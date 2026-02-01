import { Controller, Get, NotFoundException, Param, Sse } from "@nestjs/common";
import { interval, map, startWith, switchMap } from "rxjs";
import { PrismaService } from "../prisma/prisma.service";

@Controller("track")
export class TrackingController {
  constructor(private readonly prisma: PrismaService) {}

  @Get(":trackingNumber")
  async detail(@Param("trackingNumber") trackingNumber: string) {
    const shipment = await this.prisma.shipment.findUnique({
      where: { trackingNumber },
      include: {
        senderAddress: true,
        receiverAddress: true,
        currentHub: true,
        assignedDriver: true,
        proof: true,
        trackingEvents: { orderBy: { eventTime: "desc" } }
      }
    });
    if (!shipment) {
      throw new NotFoundException("Shipment not found");
    }
    return shipment;
  }

  @Sse(":trackingNumber/stream")
  stream(@Param("trackingNumber") trackingNumber: string) {
    return interval(5000).pipe(
      startWith(0),
      switchMap(async () => {
        const shipment = await this.prisma.shipment.findUnique({
          where: { trackingNumber },
          include: {
            proof: true,
            trackingEvents: { orderBy: { eventTime: "desc" } }
          }
        });
        return { data: shipment };
      }),
      map((payload) => payload)
    );
  }
}
