"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type Driver = {
  id: string;
  name: string;
  status: string;
  shipments?: { id: string; receiverAddress?: { line1: string } }[];
};

export default function AdminDriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [selected, setSelected] = useState<Driver | null>(null);

  useEffect(() => {
    apiFetch<Driver[]>("/drivers")
      .then((data) => {
        setDrivers(data);
        setSelected(data[0] ?? null);
      })
      .catch(() => setDrivers([]));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Drivers</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Driver workload</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Driver list</p>
          <div className="space-y-3">
            {drivers.map((driver) => (
              <button
                key={driver.id}
                onClick={() => setSelected(driver)}
                className="flex w-full items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-left"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{driver.name}</p>
                  <p className="text-xs text-slate-600">{driver.shipments?.length ?? 0} stops</p>
                </div>
                <span className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600">
                  {driver.status}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Driver detail</p>
            <h2 className="font-heading text-2xl font-semibold text-slate-900">{selected?.name ?? "Select a driver"}</h2>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            Today route: {selected?.shipments?.length ?? 0} stops
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Upcoming stops</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {selected?.shipments?.slice(0, 3).map((shipment) => (
                  <li key={shipment.id}>{shipment.receiverAddress?.line1 ?? "Stop address"}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Completed stops</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {(selected?.shipments ?? []).length ? (
                  <li>Completion tracking available in driver logs.</li>
                ) : (
                  <li>No stops completed yet.</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
