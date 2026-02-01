"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ShipmentTable from "@/components/user/ShipmentTable";
import { apiFetch } from "@/lib/api/client";

type Shipment = {
  trackingNumber: string;
  status: string;
  estimatedDeliveryAt?: string | null;
  receiverAddress?: { city: string; state?: string };
};

export default function PortalDashboardPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);

  useEffect(() => {
    apiFetch<Shipment[]>("/shipments").then(setShipments).catch(() => setShipments([]));
  }, []);

  const activeCount = shipments.filter((item) =>
    ["CREATED", "PICKED_UP", "IN_TRANSIT", "OUT_FOR_DELIVERY"].includes(item.status)
  ).length;
  const deliveredCount = shipments.filter((item) => item.status === "DELIVERED").length;
  const delayedCount = shipments.filter((item) => item.status === "EXCEPTION").length;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Dashboard</p>
            <h1 className="font-heading text-3xl font-semibold text-slate-900">Shipping overview</h1>
          </div>
          <Link
            href="/portal/shipments/new"
            className="rounded-full bg-cactus px-4 py-2 text-sm font-semibold text-white hover:bg-cactus-dark"
          >
            Create shipment
          </Link>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/portal/shipments/new"
            className="rounded-full bg-cactus px-4 py-2 text-sm font-semibold text-white hover:bg-cactus-dark"
          >
            Create shipment
          </Link>
          <Link
            href="/portal/pickups"
            className="rounded-full bg-cactus px-4 py-2 text-sm font-semibold text-white hover:bg-cactus-dark"
          >
            Request pickup
          </Link>
          <Link
            href="/track"
            className="rounded-full border border-cactus px-4 py-2 text-sm text-cactus hover:bg-cactus-tint"
          >
            Track package
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Active", value: activeCount, subtext: "In transit", icon: "A" },
          { label: "Delivered", value: deliveredCount, subtext: "Completed", icon: "D" },
          { label: "Delayed", value: delayedCount, subtext: "Exceptions", icon: "E" }
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-xs font-semibold text-slate-700">
                {kpi.icon}
              </span>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{kpi.label}</p>
            </div>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{kpi.value}</p>
            <p className="text-xs text-slate-500">{kpi.subtext}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Activity</p>
          <h2 className="text-xl font-semibold text-slate-900">Recent shipments</h2>
        </div>
        <ShipmentTable shipments={shipments.slice(0, 5)} />
      </div>
    </div>
  );
}
