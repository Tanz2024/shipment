"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type Shipment = {
  trackingNumber: string;
  status: string;
  estimatedDeliveryAt?: string | null;
  receiverAddress?: { city: string; state?: string };
  assignedDriver?: { id: string } | null;
};

type Driver = { id: string; name: string; shipments?: { id: string }[] };
type Exception = { trackingNumber: string; trackingEvents?: { notes?: string | null; eventTime: string }[] };

export default function OpsQueues() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [exceptions, setExceptions] = useState<Exception[]>([]);

  useEffect(() => {
    apiFetch<Shipment[]>("/shipments").then(setShipments).catch(() => setShipments([]));
    apiFetch<Driver[]>("/drivers").then(setDrivers).catch(() => setDrivers([]));
    apiFetch<Exception[]>("/exceptions").then(setExceptions).catch(() => setExceptions([]));
  }, []);

  const unassigned = shipments.filter((item) => !item.assignedDriver);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-2xl font-semibold text-slate-900">Unassigned pickups/deliveries</h2>
          <div className="mt-4 space-y-3">
            {unassigned.map((item) => (
              <div key={item.trackingNumber} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.trackingNumber}</p>
                  <p className="text-xs text-slate-600">
                    {item.receiverAddress
                      ? `${item.receiverAddress.city}${item.receiverAddress.state ? `, ${item.receiverAddress.state}` : ""}`
                      : "Destination unknown"}
                  </p>
                </div>
                <span className="text-xs text-slate-500">
                  ETA {item.estimatedDeliveryAt ? new Date(item.estimatedDeliveryAt).toLocaleTimeString() : "—"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-2xl font-semibold text-slate-900">Driver workload today</h2>
          <div className="mt-4 space-y-3">
            {drivers.map((driver) => (
              <div key={driver.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">{driver.name}</p>
                <span className="text-xs text-slate-500">{driver.shipments?.length ?? 0} stops</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-heading text-2xl font-semibold text-slate-900">Exceptions feed</h2>
        <div className="mt-4 space-y-3">
          {exceptions.map((item) => (
            <div key={item.trackingNumber} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.trackingNumber}</p>
                <p className="text-xs text-slate-600">
                  {item.trackingEvents?.[0]?.notes ?? "Exception reported"}
                </p>
              </div>
              <span className="text-xs text-slate-500">
                {item.trackingEvents?.[0]?.eventTime
                  ? new Date(item.trackingEvents[0].eventTime).toLocaleTimeString()
                  : "—"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
