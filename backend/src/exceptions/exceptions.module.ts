import { Module } from "@nestjs/common";
import { ExceptionsController } from "./exceptions.controller";
import { ShipmentsModule } from "../shipments/shipments.module";

@Module({
  imports: [ShipmentsModule],
  controllers: [ExceptionsController]
})
export class ExceptionsModule {}
