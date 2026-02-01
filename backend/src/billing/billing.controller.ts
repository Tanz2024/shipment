import { Controller, Get, Param, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Controller("billing")
export class BillingController {
  constructor(private readonly prisma: PrismaService) {}

  @Get("invoices")
  async list() {
    return this.prisma.invoice.findMany({
      include: { customer: true, items: true },
      orderBy: { updatedAt: "desc" }
    });
  }

  @Get("invoices/:id")
  async detail(@Param("id") id: string) {
    const invoice = await this.prisma.invoice.findUnique({
      where: { id },
      include: { customer: true, items: true }
    });
    if (!invoice) {
      throw new NotFoundException("Invoice not found");
    }
    return invoice;
  }
}
