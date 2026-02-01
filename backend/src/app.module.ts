import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { HealthModule } from "./health/health.module";
import { PrismaModule } from "./prisma/prisma.module";
import { ShipmentsModule } from "./shipments/shipments.module";
import { TrackingModule } from "./tracking/tracking.module";
import { DriversModule } from "./drivers/drivers.module";
import { PickupsModule } from "./pickups/pickups.module";
import { BillingModule } from "./billing/billing.module";
import { RolesModule } from "./roles/roles.module";
import { UsersModule } from "./users/users.module";
import { ExceptionsModule } from "./exceptions/exceptions.module";
import { HubsModule } from "./hubs/hubs.module";

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    HealthModule,
    ShipmentsModule,
    TrackingModule,
    DriversModule,
    PickupsModule,
    BillingModule,
    RolesModule,
    UsersModule,
    ExceptionsModule,
    HubsModule
  ]
})
export class AppModule {}
