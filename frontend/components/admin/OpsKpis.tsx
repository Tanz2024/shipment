"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type Shipment = { status: string };
type Pickup = { id: string };

export default function OpsKpis() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [pickups, setPickups] = useState<Pickup[]>([]);

  useEffect(() => {
    apiFetch<Shipment[]>("/shipments").then(setShipments).catch(() => setShipments([]));
    apiFetch<Pickup[]>("/pickups").then(setPickups).catch(() => setPickups([]));
  }, []);

  const inTransit = shipments.filter((item) => item.status === "IN_TRANSIT").length;
  const outForDelivery = shipments.filter((item) => item.status === "OUT_FOR_DELIVERY").length;
  const exceptions = shipments.filter((item) => item.status === "EXCEPTION").length;

  return (
    <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-4">
      {[
        { label: "Pickups today", value: pickups.length },
        { label: "In transit", value: inTransit },
        { label: "Out for delivery", value: outForDelivery },
        { label: "Exceptions", value: exceptions }
      ].map((kpi) => (
        <div key={kpi.label}>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{kpi.label}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">{kpi.value}</p>
        </div>
      ))}
    </div>
  );
}
