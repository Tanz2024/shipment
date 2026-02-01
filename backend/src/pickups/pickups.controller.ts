import { Controller, Get } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Controller("pickups")
export class PickupsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async list() {
    return this.prisma.pickupRequest.findMany({
      include: {
        address: true,
        customer: true
      },
      orderBy: { updatedAt: "desc" }
    });
  }
}
