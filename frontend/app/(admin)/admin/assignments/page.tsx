"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type Shipment = {
  trackingNumber: string;
  receiverAddress?: { city: string; state?: string };
  assignedDriver?: { id: string; name: string } | null;
};

type Driver = { id: string; name: string };

export default function AdminAssignmentsPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [selectedDriver, setSelectedDriver] = useState<Record<string, string>>({});

  const refresh = () => {
    apiFetch<Shipment[]>("/shipments").then(setShipments).catch(() => setShipments([]));
  };

  useEffect(() => {
    refresh();
    apiFetch<Driver[]>("/drivers").then(setDrivers).catch(() => setDrivers([]));
  }, []);

  const assign = async (trackingNumber: string) => {
    const driverId = selectedDriver[trackingNumber];
    if (!driverId) {
      return;
    }
    await apiFetch(`/shipments/${trackingNumber}/assign-driver`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ driverId })
    });
    refresh();
  };

  const unassigned = shipments.filter((item) => !item.assignedDriver);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Assign drivers</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Driver assignments</h1>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {unassigned.map((shipment) => (
          <div key={shipment.trackingNumber} className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">{shipment.trackingNumber}</p>
              <p className="text-xs text-slate-500">
                {shipment.receiverAddress
                  ? `${shipment.receiverAddress.city}${shipment.receiverAddress.state ? `, ${shipment.receiverAddress.state}` : ""}`
                  : "Destination"}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <select
                value={selectedDriver[shipment.trackingNumber] ?? ""}
                onChange={(event) =>
                  setSelectedDriver((prev) => ({ ...prev, [shipment.trackingNumber]: event.target.value }))
                }
                className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              >
                <option value="">Select driver</option>
                {drivers.map((driver) => (
                  <option key={driver.id} value={driver.id}>
                    {driver.name}
                  </option>
                ))}
              </select>
              <button
                onClick={() => assign(shipment.trackingNumber)}
                className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              >
                Assign
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
