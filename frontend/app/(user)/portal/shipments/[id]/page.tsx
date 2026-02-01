"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type TrackingEvent = {
  id: string;
  status: string;
  location: string;
  notes?: string | null;
  eventTime: string;
};

type Shipment = {
  trackingNumber: string;
  status: string;
  service: string;
  estimatedDeliveryAt?: string | null;
  senderAddress?: { city: string; state?: string };
  receiverAddress?: { city: string; state?: string };
  trackingEvents: TrackingEvent[];
  documents: { type: string; url: string }[];
};

export default function PortalShipmentDetailPage({ params }: { params: { id: string } }) {
  const [shipment, setShipment] = useState<Shipment | null>(null);

  useEffect(() => {
    apiFetch<Shipment>(`/shipments/${params.id}`).then(setShipment).catch(() => setShipment(null));
  }, [params.id]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Shipment detail</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">{shipment?.trackingNumber ?? params.id}</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-xl text-forest-900">Shipment summary</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <p>
              From: {shipment?.senderAddress?.city ?? "—"}
              {shipment?.senderAddress?.state ? `, ${shipment.senderAddress.state}` : ""}
            </p>
            <p>
              To: {shipment?.receiverAddress?.city ?? "—"}
              {shipment?.receiverAddress?.state ? `, ${shipment.receiverAddress.state}` : ""}
            </p>
            <p>Service: {shipment?.service ?? "—"}</p>
            <p>Status: {shipment?.status ?? "—"}</p>
            <p>
              ETA:{" "}
              {shipment?.estimatedDeliveryAt
                ? new Date(shipment.estimatedDeliveryAt).toLocaleString()
                : "—"}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
              Download label
            </button>
            <button className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700">
              Download invoice
            </button>
            <Link
              href="/support"
              className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700"
            >
              Contact support
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-xl text-forest-900">Timeline</h2>
          <div className="mt-4 space-y-3">
            {shipment?.trackingEvents?.map((event) => (
              <div key={event.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-forest-900">{event.status}</p>
                  <p className="text-xs text-slate-600">{event.location}</p>
                </div>
                <span className="text-xs text-slate-500">
                  {new Date(event.eventTime).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
