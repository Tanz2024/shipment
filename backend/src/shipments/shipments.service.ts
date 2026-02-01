import { Injectable } from "@nestjs/common";
import { Prisma, ShipmentStatus, ServiceLevel, TransportMode } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";

type ShipmentFilters = {
  status?: ShipmentStatus;
  tracking?: string;
  destination?: string;
  hub?: string;
  dateFrom?: Date;
  dateTo?: Date;
};

@Injectable()
export class ShipmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async listShipments(filters: ShipmentFilters) {
    const where: Prisma.ShipmentWhereInput = {};

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.tracking) {
      where.OR = [
        { trackingNumber: { contains: filters.tracking, mode: "insensitive" } },
        { customer: { name: { contains: filters.tracking, mode: "insensitive" } } },
        { customer: { phone: { contains: filters.tracking, mode: "insensitive" } } }
      ];
    }

    if (filters.destination) {
      where.receiverAddress = {
        city: { contains: filters.destination, mode: "insensitive" }
      };
    }

    if (filters.hub) {
      const hub = await this.prisma.hub.findFirst({
        where: { name: { contains: filters.hub, mode: "insensitive" } }
      });
      if (hub) {
        where.currentHubId = hub.id;
      }
    }

    if (filters.dateFrom || filters.dateTo) {
      where.createdAt = {};
      if (filters.dateFrom) {
        where.createdAt.gte = filters.dateFrom;
      }
      if (filters.dateTo) {
        where.createdAt.lte = filters.dateTo;
      }
    }

    return this.prisma.shipment.findMany({
      where,
      include: {
        customer: true,
        senderAddress: true,
        receiverAddress: true,
        assignedDriver: true,
        currentHub: true,
        packages: true,
        proof: true,
        trackingEvents: { orderBy: { eventTime: "desc" }, take: 10 }
      },
      orderBy: { updatedAt: "desc" }
    });
  }

  async getShipment(trackingNumber: string) {
    return this.prisma.shipment.findUnique({
      where: { trackingNumber },
      include: {
        senderAddress: true,
        receiverAddress: true,
        assignedDriver: true,
        currentHub: true,
        customer: true,
        packages: true,
        proof: true,
        documents: true,
        trackingEvents: { orderBy: { eventTime: "desc" } }
      }
    });
  }

  async createShipment(payload: {
    customerId?: string;
    sender: {
      name?: string;
      phone?: string;
      line1: string;
      line2?: string;
      city: string;
      state?: string;
      postalCode?: string;
      country: string;
    };
    receiver: {
      name?: string;
      phone?: string;
      line1: string;
      line2?: string;
      city: string;
      state?: string;
      postalCode?: string;
      country: string;
    };
    package: {
      weightKg?: number;
      lengthCm?: number;
      widthCm?: number;
      heightCm?: number;
      description?: string;
    };
    service?: ServiceLevel;
    transportMode?: TransportMode;
    pickupWindow?: { start?: Date; end?: Date };
  }) {
    const senderAddress = await this.prisma.address.create({ data: payload.sender });
    const receiverAddress = await this.prisma.address.create({ data: payload.receiver });

    const trackingNumber = `CACT-${Math.floor(1000 + Math.random() * 9000)}`;
    const estimatedDeliveryAt = new Date();
    estimatedDeliveryAt.setDate(estimatedDeliveryAt.getDate() + 4);

    const shipment = await this.prisma.shipment.create({
      data: {
        trackingNumber,
        customerId: payload.customerId,
        senderAddressId: senderAddress.id,
        receiverAddressId: receiverAddress.id,
        service: payload.service ?? "STANDARD",
        transportMode: payload.transportMode ?? "LAND",
        status: "CREATED",
        estimatedDeliveryAt
      },
      include: {
        senderAddress: true,
        receiverAddress: true
      }
    });

    await this.prisma.package.create({
      data: {
        shipmentId: shipment.id,
        weightKg: payload.package.weightKg ? new Prisma.Decimal(payload.package.weightKg) : null,
        lengthCm: payload.package.lengthCm ? new Prisma.Decimal(payload.package.lengthCm) : null,
        widthCm: payload.package.widthCm ? new Prisma.Decimal(payload.package.widthCm) : null,
        heightCm: payload.package.heightCm ? new Prisma.Decimal(payload.package.heightCm) : null,
        description: payload.package.description
      }
    });

    await this.prisma.trackingEvent.create({
      data: {
        shipmentId: shipment.id,
        status: "CREATED",
        location: `${payload.sender.city}${payload.sender.state ? `, ${payload.sender.state}` : ""}`,
        notes: "Shipment created"
      }
    });

    if (payload.pickupWindow?.start || payload.pickupWindow?.end) {
      await this.prisma.pickupRequest.create({
        data: {
          customerId: payload.customerId,
          addressId: senderAddress.id,
          status: "SCHEDULED",
          windowStart: payload.pickupWindow.start,
          windowEnd: payload.pickupWindow.end
        }
      });
    }

    return shipment;
  }

  async addTrackingEvent(trackingNumber: string, data: { status: ShipmentStatus; location: string; notes?: string }) {
    const shipment = await this.prisma.shipment.findUnique({ where: { trackingNumber } });
    if (!shipment) {
      return null;
    }
    await this.prisma.shipment.update({
      where: { trackingNumber },
      data: { status: data.status }
    });
    const event = await this.prisma.trackingEvent.create({
      data: {
        shipmentId: shipment.id,
        status: data.status,
        location: data.location,
        notes: data.notes
      }
    });
    if (data.status === "DELIVERED") {
      await this.prisma.proofOfDelivery.upsert({
        where: { shipmentId: shipment.id },
        update: { deliveredAt: new Date(), signatureName: "Signature on file" },
        create: { shipmentId: shipment.id, deliveredAt: new Date(), signatureName: "Signature on file" }
      });
    }
    return event;
  }

  async assignDriver(trackingNumber: string, driverId: string) {
    return this.prisma.shipment.update({
      where: { trackingNumber },
      data: { assignedDriverId: driverId }
    });
  }

  async reroute(trackingNumber: string, hubId: string) {
    return this.prisma.shipment.update({
      where: { trackingNumber },
      data: { currentHubId: hubId }
    });
  }

  async markException(trackingNumber: string, notes?: string) {
    const shipment = await this.prisma.shipment.update({
      where: { trackingNumber },
      data: { status: "EXCEPTION" }
    });
    await this.prisma.trackingEvent.create({
      data: {
        shipmentId: shipment.id,
        status: "EXCEPTION",
        location: shipment.currentHubId ? "Hub exception" : "Exception",
        notes: notes ?? "Exception reported"
      }
    });
    return shipment;
  }

  async listExceptions() {
    return this.prisma.shipment.findMany({
      where: { status: "EXCEPTION" },
      include: {
        receiverAddress: true,
        currentHub: true,
        trackingEvents: { orderBy: { eventTime: "desc" }, take: 1 }
      },
      orderBy: { updatedAt: "desc" }
    });
  }
}
