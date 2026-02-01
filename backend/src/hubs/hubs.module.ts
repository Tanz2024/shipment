import { Module } from "@nestjs/common";
import { HubsController } from "./hubs.controller";
import { PrismaModule } from "../prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  controllers: [HubsController]
})
export class HubsModule {}
