import { Prisma, PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function getOrCreateRole(name: string, description: string) {
  return prisma.role.upsert({
    where: { name },
    update: { description },
    create: { name, description }
  });
}

async function getOrCreatePermission(key: string, description: string) {
  return prisma.permission.upsert({
    where: { key },
    update: { description },
    create: { key, description }
  });
}

async function getOrCreateHub(name: string, city: string, state: string, country: string) {
  const existing = await prisma.hub.findFirst({ where: { name } });
  if (existing) {
    return existing;
  }
  return prisma.hub.create({ data: { name, city, state, country } });
}

async function getOrCreateCustomer(name: string, email: string, phone: string) {
  const existing = await prisma.customer.findFirst({ where: { name } });
  if (existing) {
    return existing;
  }
  return prisma.customer.create({ data: { name, email, phone } });
}

async function getOrCreateDriver(data: { name: string; phone: string; status: "AVAILABLE" | "BUSY" | "OFFLINE"; hubId: string }) {
  const existing = await prisma.driver.findFirst({ where: { name: data.name } });
  if (existing) {
    return prisma.driver.update({
      where: { id: existing.id },
      data: { status: data.status, hubId: data.hubId }
    });
  }
  return prisma.driver.create({ data });
}

async function getOrCreateAddress(data: {
  name?: string;
  phone?: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode?: string;
  country: string;
}) {
  const existing = await prisma.address.findFirst({
    where: {
      line1: data.line1,
      city: data.city,
      postalCode: data.postalCode
    }
  });
  if (existing) {
    return existing;
  }
  return prisma.address.create({ data });
}

async function main() {
  const [adminRole, dispatcherRole, supportRole, customerRole] = await Promise.all([
    getOrCreateRole("Admin", "Full platform access"),
    getOrCreateRole("Dispatcher", "Assign drivers and manage ops queues"),
    getOrCreateRole("Support", "Handle customer updates and exceptions"),
    getOrCreateRole("Customer", "Customer portal access")
  ]);

  const permissions = await Promise.all([
    getOrCreatePermission("shipments.manage", "Manage shipments and status"),
    getOrCreatePermission("drivers.assign", "Assign drivers and routes"),
    getOrCreatePermission("exceptions.manage", "Manage exceptions and reroutes"),
    getOrCreatePermission("reports.view", "View reports and KPIs"),
    getOrCreatePermission("users.manage", "Manage users and roles"),
    getOrCreatePermission("shipments.create", "Create and track shipments"),
    getOrCreatePermission("billing.view", "View invoices and billing")
  ]);

  await prisma.rolePermission.createMany({
    data: [
      { roleId: adminRole.id, permissionId: permissions[0].id },
      { roleId: adminRole.id, permissionId: permissions[1].id },
      { roleId: adminRole.id, permissionId: permissions[2].id },
      { roleId: adminRole.id, permissionId: permissions[3].id },
      { roleId: adminRole.id, permissionId: permissions[4].id },
      { roleId: adminRole.id, permissionId: permissions[5].id },
      { roleId: adminRole.id, permissionId: permissions[6].id },
      { roleId: dispatcherRole.id, permissionId: permissions[0].id },
      { roleId: dispatcherRole.id, permissionId: permissions[1].id },
      { roleId: dispatcherRole.id, permissionId: permissions[2].id },
      { roleId: supportRole.id, permissionId: permissions[0].id },
      { roleId: supportRole.id, permissionId: permissions[2].id },
      { roleId: supportRole.id, permissionId: permissions[6].id },
      { roleId: customerRole.id, permissionId: permissions[5].id }
    ],
    skipDuplicates: true
  });

  const adminPassword = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("user123", 10);

  const adminUser = await prisma.user.upsert({
    where: { username: "admin" },
    update: { passwordHash: adminPassword, roleId: adminRole.id },
    create: {
      username: "admin",
      email: "admin@cactus.local",
      passwordHash: adminPassword,
      roleId: adminRole.id
    }
  });

  const customerUser = await prisma.user.upsert({
    where: { username: "user" },
    update: { passwordHash: userPassword, roleId: customerRole.id },
    create: {
      username: "user",
      email: "user@cactus.local",
      passwordHash: userPassword,
      roleId: customerRole.id
    }
  });

  const customer = await getOrCreateCustomer("Apex Labs", "ops@apexlabs.io", "+1 (555) 013-4550");

  const [denverHub, dallasHub, chicagoHub] = await Promise.all([
    getOrCreateHub("Denver Hub", "Denver", "CO", "USA"),
    getOrCreateHub("Dallas Hub", "Dallas", "TX", "USA"),
    getOrCreateHub("Chicago Hub", "Chicago", "IL", "USA")
  ]);

  const [driverAriana, driverLuis, driverPriya] = await Promise.all([
    getOrCreateDriver({ name: "Ariana C.", phone: "+1 (555) 010-1101", status: "AVAILABLE", hubId: denverHub.id }),
    getOrCreateDriver({ name: "Luis R.", phone: "+1 (555) 010-2202", status: "BUSY", hubId: dallasHub.id }),
    getOrCreateDriver({ name: "Priya S.", phone: "+1 (555) 010-3303", status: "AVAILABLE", hubId: chicagoHub.id })
  ]);

  const senderAddress = await getOrCreateAddress({
    name: "Apex Labs",
    phone: "+1 (555) 013-4550",
    line1: "1140 Blake St",
    city: "Denver",
    state: "CO",
    postalCode: "80202",
    country: "USA"
  });

  const receiverAddress = await getOrCreateAddress({
    name: "Orbit Retail",
    phone: "+1 (555) 014-2201",
    line1: "350 Pine Ave",
    city: "Long Beach",
    state: "CA",
    postalCode: "90802",
    country: "USA"
  });

  const shipmentOne = await prisma.shipment.upsert({
    where: { trackingNumber: "CACT-2047" },
    update: {
      status: "IN_TRANSIT",
      service: "EXPRESS",
      transportMode: "LAND",
      currentHubId: denverHub.id,
      assignedDriverId: driverAriana.id,
      estimatedDeliveryAt: new Date("2025-10-18T18:30:00Z")
    },
    create: {
      trackingNumber: "CACT-2047",
      customerId: customer.id,
      senderAddressId: senderAddress.id,
      receiverAddressId: receiverAddress.id,
      service: "EXPRESS",
      transportMode: "LAND",
      status: "IN_TRANSIT",
      currentHubId: denverHub.id,
      assignedDriverId: driverAriana.id,
      estimatedDeliveryAt: new Date("2025-10-18T18:30:00Z")
    }
  });

  const shipmentTwo = await prisma.shipment.upsert({
    where: { trackingNumber: "CACT-3321" },
    update: {
      status: "DELIVERED",
      service: "STANDARD",
      transportMode: "AIR",
      currentHubId: dallasHub.id,
      assignedDriverId: driverLuis.id,
      estimatedDeliveryAt: new Date("2025-10-13T17:00:00Z")
    },
    create: {
      trackingNumber: "CACT-3321",
      customerId: customer.id,
      senderAddressId: senderAddress.id,
      receiverAddressId: receiverAddress.id,
      service: "STANDARD",
      transportMode: "AIR",
      status: "DELIVERED",
      currentHubId: dallasHub.id,
      assignedDriverId: driverLuis.id,
      estimatedDeliveryAt: new Date("2025-10-13T17:00:00Z")
    }
  });

  const shipmentThree = await prisma.shipment.upsert({
    where: { trackingNumber: "CACT-4983" },
    update: {
      status: "EXCEPTION",
      service: "INTERNATIONAL",
      transportMode: "SEA",
      currentHubId: chicagoHub.id,
      assignedDriverId: driverPriya.id,
      estimatedDeliveryAt: new Date("2025-10-20T15:15:00Z")
    },
    create: {
      trackingNumber: "CACT-4983",
      customerId: customer.id,
      senderAddressId: senderAddress.id,
      receiverAddressId: receiverAddress.id,
      service: "INTERNATIONAL",
      transportMode: "SEA",
      status: "EXCEPTION",
      currentHubId: chicagoHub.id,
      assignedDriverId: driverPriya.id,
      estimatedDeliveryAt: new Date("2025-10-20T15:15:00Z")
    }
  });

  await prisma.package.deleteMany({ where: { shipmentId: { in: [shipmentOne.id, shipmentTwo.id, shipmentThree.id] } } });
  await prisma.package.createMany({
    data: [
      {
        shipmentId: shipmentOne.id,
        weightKg: new Prisma.Decimal(5.2),
        lengthCm: new Prisma.Decimal(45),
        widthCm: new Prisma.Decimal(30),
        heightCm: new Prisma.Decimal(20),
        description: "Medical supplies"
      },
      {
        shipmentId: shipmentTwo.id,
        weightKg: new Prisma.Decimal(12.4),
        lengthCm: new Prisma.Decimal(60),
        widthCm: new Prisma.Decimal(40),
        heightCm: new Prisma.Decimal(35),
        description: "Retail displays"
      },
      {
        shipmentId: shipmentThree.id,
        weightKg: new Prisma.Decimal(22.8),
        lengthCm: new Prisma.Decimal(90),
        widthCm: new Prisma.Decimal(55),
        heightCm: new Prisma.Decimal(50),
        description: "International freight"
      }
    ]
  });

  await prisma.trackingEvent.deleteMany({ where: { shipmentId: { in: [shipmentOne.id, shipmentTwo.id, shipmentThree.id] } } });
  await prisma.trackingEvent.createMany({
    data: [
      {
        shipmentId: shipmentOne.id,
        status: "PICKED_UP",
        location: "Denver, CO",
        notes: "Shipment collected",
        eventTime: new Date("2025-10-14T09:12:00Z")
      },
      {
        shipmentId: shipmentOne.id,
        status: "IN_TRANSIT",
        location: "North Platte, NE",
        notes: "Departed hub",
        eventTime: new Date("2025-10-14T18:05:00Z")
      },
      {
        shipmentId: shipmentTwo.id,
        status: "DELIVERED",
        location: "Dallas, TX",
        notes: "Signed by R. Patel",
        eventTime: new Date("2025-10-13T15:42:00Z")
      },
      {
        shipmentId: shipmentThree.id,
        status: "EXCEPTION",
        location: "Chicago, IL",
        notes: "Customs hold",
        eventTime: new Date("2025-10-20T09:15:00Z")
      }
    ]
  });

  await prisma.proofOfDelivery.upsert({
    where: { shipmentId: shipmentTwo.id },
    update: {
      deliveredAt: new Date("2025-10-13T15:42:00Z"),
      signatureName: "R. Patel",
      photoUrl: "https://example.com/pod/cact-3321.jpg"
    },
    create: {
      shipmentId: shipmentTwo.id,
      deliveredAt: new Date("2025-10-13T15:42:00Z"),
      signatureName: "R. Patel",
      photoUrl: "https://example.com/pod/cact-3321.jpg"
    }
  });

  await prisma.pickupRequest.upsert({
    where: { id: "pickup-1" },
    update: {
      customerId: customer.id,
      addressId: senderAddress.id,
      status: "SCHEDULED",
      windowStart: new Date("2025-10-16T09:00:00Z"),
      windowEnd: new Date("2025-10-16T12:00:00Z"),
      notes: "Dock 3 access"
    },
    create: {
      id: "pickup-1",
      customerId: customer.id,
      addressId: senderAddress.id,
      status: "SCHEDULED",
      windowStart: new Date("2025-10-16T09:00:00Z"),
      windowEnd: new Date("2025-10-16T12:00:00Z"),
      notes: "Dock 3 access"
    }
  });

  const invoice = await prisma.invoice.upsert({
    where: { id: "invoice-1" },
    update: {
      customerId: customer.id,
      status: "SENT",
      total: new Prisma.Decimal(1240.5),
      issuedAt: new Date("2025-10-12T10:00:00Z"),
      dueAt: new Date("2025-11-01T10:00:00Z")
    },
    create: {
      id: "invoice-1",
      customerId: customer.id,
      status: "SENT",
      total: new Prisma.Decimal(1240.5),
      issuedAt: new Date("2025-10-12T10:00:00Z"),
      dueAt: new Date("2025-11-01T10:00:00Z")
    }
  });

  await prisma.invoiceItem.deleteMany({ where: { invoiceId: invoice.id } });
  await prisma.invoiceItem.createMany({
    data: [
      {
        invoiceId: invoice.id,
        description: "Express shipment CACT-2047",
        quantity: 1,
        unitPrice: new Prisma.Decimal(520.25),
        lineTotal: new Prisma.Decimal(520.25)
      },
      {
        invoiceId: invoice.id,
        description: "International shipment CACT-4983",
        quantity: 1,
        unitPrice: new Prisma.Decimal(720.25),
        lineTotal: new Prisma.Decimal(720.25)
      }
    ]
  });

  await prisma.shipmentDocument.deleteMany({ where: { shipmentId: { in: [shipmentOne.id, shipmentTwo.id, shipmentThree.id] } } });
  await prisma.shipmentDocument.createMany({
    data: [
      {
        shipmentId: shipmentOne.id,
        type: "LABEL",
        url: "https://example.com/docs/cact-2047-label.pdf"
      },
      {
        shipmentId: shipmentTwo.id,
        type: "INVOICE",
        url: "https://example.com/docs/cact-3321-invoice.pdf"
      }
    ]
  });

  console.log("Seed complete", { adminUser: adminUser.username, customerUser: customerUser.username });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
