import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Query
} from "@nestjs/common";
import { ShipmentStatus } from "@prisma/client";
import { ShipmentsService } from "./shipments.service";

@Controller("shipments")
export class ShipmentsController {
  constructor(private readonly shipmentsService: ShipmentsService) {}

  @Get()
  async list(
    @Query("status") status?: ShipmentStatus,
    @Query("tracking") tracking?: string,
    @Query("destination") destination?: string,
    @Query("hub") hub?: string,
    @Query("dateRange") dateRange?: string
  ) {
    const now = new Date();
    let dateFrom: Date | undefined;

    if (dateRange === "today") {
      dateFrom = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    } else if (dateRange === "last7") {
      dateFrom = new Date();
      dateFrom.setDate(now.getDate() - 7);
    } else if (dateRange === "last30") {
      dateFrom = new Date();
      dateFrom.setDate(now.getDate() - 30);
    }

    return this.shipmentsService.listShipments({
      status,
      tracking,
      destination,
      hub,
      dateFrom
    });
  }

  @Get(":trackingNumber")
  async detail(@Param("trackingNumber") trackingNumber: string) {
    const shipment = await this.shipmentsService.getShipment(trackingNumber);
    if (!shipment) {
      throw new NotFoundException("Shipment not found");
    }
    return shipment;
  }

  @Post()
  async create(@Body() body: any) {
    return this.shipmentsService.createShipment(body);
  }

  @Post(":trackingNumber/scan")
  async scan(
    @Param("trackingNumber") trackingNumber: string,
    @Body() body: { status: ShipmentStatus; location: string; notes?: string }
  ) {
    const result = await this.shipmentsService.addTrackingEvent(trackingNumber, body);
    if (!result) {
      throw new NotFoundException("Shipment not found");
    }
    return result;
  }

  @Post(":trackingNumber/assign-driver")
  async assignDriver(@Param("trackingNumber") trackingNumber: string, @Body() body: { driverId: string }) {
    return this.shipmentsService.assignDriver(trackingNumber, body.driverId);
  }

  @Post(":trackingNumber/reroute")
  async reroute(@Param("trackingNumber") trackingNumber: string, @Body() body: { hubId: string }) {
    return this.shipmentsService.reroute(trackingNumber, body.hubId);
  }

  @Post(":trackingNumber/exception")
  async markException(@Param("trackingNumber") trackingNumber: string, @Body() body: { notes?: string }) {
    return this.shipmentsService.markException(trackingNumber, body.notes);
  }
}
