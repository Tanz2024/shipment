import { Controller, Get, Param, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Controller("drivers")
export class DriversController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async list() {
    return this.prisma.driver.findMany({
      include: {
        hub: true,
        shipments: {
          where: { status: { in: ["IN_TRANSIT", "OUT_FOR_DELIVERY"] } },
          include: { receiverAddress: true }
        }
      },
      orderBy: { updatedAt: "desc" }
    });
  }

  @Get(":id")
  async detail(@Param("id") id: string) {
    const driver = await this.prisma.driver.findUnique({
      where: { id },
      include: {
        hub: true,
        shipments: {
          include: { receiverAddress: true, trackingEvents: { orderBy: { eventTime: "desc" }, take: 1 } }
        }
      }
    });
    if (!driver) {
      throw new NotFoundException("Driver not found");
    }
    return driver;
  }
}
