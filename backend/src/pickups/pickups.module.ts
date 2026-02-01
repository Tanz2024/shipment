import { Module } from "@nestjs/common";
import { PickupsController } from "./pickups.controller";
import { PrismaModule } from "../prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  controllers: [PickupsController]
})
export class PickupsModule {}
