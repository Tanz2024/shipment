"use client";

import { useEffect, useState } from "react";
import TrackSearch from "@/components/public/TrackSearch";
import StatusBadge from "@/components/shipments/StatusBadge";
import { apiFetch } from "@/lib/api/client";

type TrackingEvent = {
  id: string;
  status: string;
  location: string;
  eventTime: string;
};

type Shipment = {
  trackingNumber: string;
  status: string;
  estimatedDeliveryAt?: string | null;
  trackingEvents: TrackingEvent[];
};

export default function TrackPage() {
  const [shipment, setShipment] = useState<Shipment | null>(null);

  useEffect(() => {
    apiFetch<Shipment>("/track/CACT-2047").then(setShipment).catch(() => setShipment(null));
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="space-y-6 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Track shipment</p>
        <h1 className="font-heading text-4xl font-semibold text-slate-900 md:text-5xl">
          Instant tracking for every delivery.
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-slate-600">
          Enter a tracking number to see live status, ETA, and proof of delivery updates in one view.
        </p>
        <TrackSearch />
      </div>

      <section className="mt-14 grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            {shipment?.status ? <StatusBadge status={shipment.status as any} /> : null}
            <span className="text-xs text-steel/60">
              ETA {shipment?.estimatedDeliveryAt ? new Date(shipment.estimatedDeliveryAt).toLocaleDateString() : "-"}
            </span>
          </div>
          <h2 className="font-heading text-2xl font-semibold text-slate-900">{shipment?.trackingNumber ?? "CACT-2047"}</h2>
          <p className="text-sm text-steel/70">
            {shipment?.trackingEvents?.[0]
              ? `Last scan: ${shipment.trackingEvents[0].location} at ${new Date(
                  shipment.trackingEvents[0].eventTime
                ).toLocaleString()}`
              : "Last scan information will appear here."}
          </p>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            Proof of delivery will be attached once received.
          </div>
        </div>
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-xl text-forest-900">Tracking timeline</h3>
            <span className="text-xs uppercase tracking-[0.3em] text-forest-600">Live</span>
          </div>
          <div className="space-y-3">
            {shipment?.trackingEvents?.map((event) => (
              <div key={event.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-forest-900">{event.status}</p>
                  <p className="text-xs text-steel/70">{event.location}</p>
                </div>
                <span className="text-xs text-slate-500">
                  {new Date(event.eventTime).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Map preview</p>
            <div className="mt-3 h-40 rounded-2xl bg-[linear-gradient(120deg,#f2f7f3_0%,#ddebe0_60%,#bbd6c1_100%)]" />
          </div>
        </div>
      </section>
    </main>
  );
}
