"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type Pickup = {
  id: string;
  status: string;
  address?: { line1: string; city: string; state?: string };
};

export default function PortalPickupsPage() {
  const [pickups, setPickups] = useState<Pickup[]>([]);

  useEffect(() => {
    apiFetch<Pickup[]>("/pickups").then(setPickups).catch(() => setPickups([]));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Pickup requests</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Scheduled pickups</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {pickups.map((pickup) => (
          <div key={pickup.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{pickup.id}</p>
            <p className="mt-3 text-xl font-semibold text-slate-900">
              {pickup.address ? pickup.address.line1 : "Pickup location"}
            </p>
            <p className="text-sm text-slate-600">
              {pickup.address
                ? `${pickup.address.city}${pickup.address.state ? `, ${pickup.address.state}` : ""}`
                : "—"}
            </p>
            <p className="text-sm text-slate-600">{pickup.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
