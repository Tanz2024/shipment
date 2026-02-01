import { Controller, Get } from "@nestjs/common";
import { ShipmentsService } from "../shipments/shipments.service";

@Controller("exceptions")
export class ExceptionsController {
  constructor(private readonly shipmentsService: ShipmentsService) {}

  @Get()
  async list() {
    return this.shipmentsService.listExceptions();
  }
}
