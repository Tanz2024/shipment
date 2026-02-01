"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type Shipment = {
  trackingNumber: string;
  status: string;
  trackingEvents?: { eventTime: string; location: string; notes?: string | null }[];
};

export default function AdminStatusUpdatesPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [trackingNumber, setTrackingNumber] = useState("");
  const [status, setStatus] = useState("IN_TRANSIT");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const refresh = () => {
    apiFetch<Shipment[]>("/shipments").then(setShipments).catch(() => setShipments([]));
  };

  useEffect(() => {
    refresh();
  }, []);

  const submitUpdate = async () => {
    if (!trackingNumber || !location) {
      return;
    }
    await apiFetch(`/shipments/${trackingNumber}/scan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, location, notes })
    });
    setLocation("");
    setNotes("");
    refresh();
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Status updates</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Manual scan updates</h1>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="grid gap-3 md:grid-cols-4">
          <input
            value={trackingNumber}
            onChange={(event) => setTrackingNumber(event.target.value)}
            className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
            placeholder="Tracking number"
          />
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
          >
            <option value="PICKED_UP">Picked up</option>
            <option value="IN_TRANSIT">In transit</option>
            <option value="OUT_FOR_DELIVERY">Out for delivery</option>
            <option value="DELIVERED">Delivered</option>
            <option value="EXCEPTION">Exception</option>
          </select>
          <input
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
            placeholder="Location"
          />
          <input
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
            placeholder="Notes"
          />
        </div>
        <button
          onClick={submitUpdate}
          className="mt-4 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Add status update
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Recent updates</p>
        <div className="mt-4 space-y-3">
          {shipments.map((shipment) => (
            <div key={shipment.trackingNumber} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-sm font-semibold text-slate-900">{shipment.trackingNumber}</p>
              <p className="text-xs text-slate-600">
                {shipment.trackingEvents?.[0]?.location ?? "Location"} • {shipment.status}
              </p>
              <p className="text-xs text-slate-500">
                {shipment.trackingEvents?.[0]?.eventTime
                  ? new Date(shipment.trackingEvents[0].eventTime).toLocaleString()
                  : "—"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
