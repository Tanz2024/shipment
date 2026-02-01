"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type TrackingEvent = { id: string; status: string; location: string; eventTime: string };
type Driver = { id: string; name: string };
type Hub = { id: string; name: string };
type Shipment = {
  trackingNumber: string;
  senderAddress?: { line1: string };
  receiverAddress?: { line1: string };
  assignedDriver?: { id: string; name: string };
  currentHub?: { id: string; name: string };
  proof?: { signatureName?: string | null; deliveredAt?: string | null } | null;
  trackingEvents: TrackingEvent[];
};

export default function AdminShipmentDetailPage({ params }: { params: { id: string } }) {
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [hubs, setHubs] = useState<Hub[]>([]);
  const [driverId, setDriverId] = useState("");
  const [scanStatus, setScanStatus] = useState("IN_TRANSIT");
  const [scanLocation, setScanLocation] = useState("");
  const [scanNotes, setScanNotes] = useState("");
  const [hubId, setHubId] = useState("");

  const refresh = () => {
    apiFetch<Shipment>(`/shipments/${params.id}`).then(setShipment).catch(() => setShipment(null));
  };

  useEffect(() => {
    refresh();
    apiFetch<Driver[]>("/drivers").then(setDrivers).catch(() => setDrivers([]));
    apiFetch<Hub[]>("/hubs").then(setHubs).catch(() => setHubs([]));
  }, [params.id]);

  const assignDriver = async () => {
    if (!driverId) return;
    await apiFetch(`/shipments/${params.id}/assign-driver`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ driverId })
    });
    refresh();
  };

  const addEvent = async () => {
    if (!scanLocation) return;
    await apiFetch(`/shipments/${params.id}/scan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: scanStatus, location: scanLocation, notes: scanNotes })
    });
    setScanLocation("");
    setScanNotes("");
    refresh();
  };

  const reroute = async () => {
    if (!hubId) return;
    await apiFetch(`/shipments/${params.id}/reroute`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hubId })
    });
    refresh();
  };

  const markException = async () => {
    await apiFetch(`/shipments/${params.id}/exception`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes: "Exception marked from admin." })
    });
    refresh();
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Shipment detail</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">{shipment?.trackingNumber ?? params.id}</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div>
            <h2 className="font-heading text-xl font-semibold text-slate-900">Edit shipment</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <input
                className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
                placeholder={shipment?.senderAddress?.line1 ?? "Pickup address"}
              />
              <input
                className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
                placeholder={shipment?.receiverAddress?.line1 ?? "Delivery address"}
              />
              <input className="rounded-2xl border border-slate-200 px-4 py-2 text-sm" placeholder="Contact name" />
              <input className="rounded-2xl border border-slate-200 px-4 py-2 text-sm" placeholder="Contact phone" />
              <input className="rounded-2xl border border-slate-200 px-4 py-2 text-sm" placeholder="Service level" />
              <input className="rounded-2xl border border-slate-200 px-4 py-2 text-sm" placeholder="Handling notes" />
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold text-slate-900">Assign driver</h3>
            <div className="mt-3 flex flex-wrap gap-3">
              <select
                value={driverId}
                onChange={(event) => setDriverId(event.target.value)}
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
                className="rounded-full bg-cactus px-4 py-2 text-sm font-semibold text-white hover:bg-cactus-dark"
                onClick={assignDriver}
              >
                Assign
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold text-slate-900">Add scan event</h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <select
                value={scanStatus}
                onChange={(event) => setScanStatus(event.target.value)}
                className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              >
                <option value="PICKED_UP">Picked up</option>
                <option value="IN_TRANSIT">In transit</option>
                <option value="OUT_FOR_DELIVERY">Out for delivery</option>
                <option value="DELIVERED">Delivered</option>
                <option value="EXCEPTION">Exception</option>
              </select>
              <input
                value={scanLocation}
                onChange={(event) => setScanLocation(event.target.value)}
                className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
                placeholder="Location"
              />
              <input
                value={scanNotes}
                onChange={(event) => setScanNotes(event.target.value)}
                className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
                placeholder="Notes"
              />
              <button
                className="rounded-full border border-cactus px-4 py-2 text-sm text-cactus hover:bg-cactus-tint"
                onClick={addEvent}
              >
                Add event
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-xl font-semibold text-slate-900">Timeline</h2>
          <div className="space-y-3">
            {shipment?.trackingEvents?.map((event) => (
              <div key={event.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{event.status}</p>
                  <p className="text-xs text-slate-600">{event.location}</p>
                </div>
                <span className="text-xs text-slate-500">{new Date(event.eventTime).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Proof of delivery</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-[1fr,0.8fr]">
              <div className="h-24 rounded-2xl bg-white" />
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
                Signature: {shipment?.proof?.signatureName ?? "—"}
                <div className="mt-2 text-xs text-slate-500">
                  Captured {shipment?.proof?.deliveredAt ? new Date(shipment.proof.deliveredAt).toLocaleString() : "—"}.
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="rounded-full border border-cactus px-4 py-2 text-sm text-cactus hover:bg-cactus-tint"
              onClick={markException}
            >
              Mark exception
            </button>
            <div className="flex flex-wrap gap-3">
              <select
                value={hubId}
                onChange={(event) => setHubId(event.target.value)}
                className="rounded-full border border-cactus px-4 py-2 text-sm text-cactus"
              >
                <option value="">Reroute shipment</option>
                {hubs.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
              <button
                className="rounded-full border border-cactus px-4 py-2 text-sm text-cactus hover:bg-cactus-tint"
                onClick={reroute}
              >
                Apply reroute
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
