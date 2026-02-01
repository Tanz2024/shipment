"use client";

import { useEffect, useState } from "react";
import StatusBadge from "@/components/shipments/StatusBadge";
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
  estimatedDeliveryAt?: string | null;
  senderAddress?: { city: string; state?: string };
  receiverAddress?: { city: string; state?: string };
  proof?: { deliveredAt: string; signatureName?: string | null; photoUrl?: string | null } | null;
  trackingEvents: TrackingEvent[];
};

export default function TrackingResultPage({
  params
}: {
  params: { trackingNumber: string };
}) {
  const [shipment, setShipment] = useState<Shipment | null>(null);

  useEffect(() => {
    apiFetch<Shipment>(`/track/${params.trackingNumber}`)
      .then(setShipment)
      .catch(() => setShipment(null));
  }, [params.trackingNumber]);

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
    const source = new EventSource(`${baseUrl}/track/${params.trackingNumber}/stream`);
    source.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        setShipment(payload.data ?? payload);
      } catch {
        // ignore malformed payload
      }
    };
    return () => {
      source.close();
    };
  }, [params.trackingNumber]);

  const delivered = shipment?.status === "DELIVERED";

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Tracking result</p>
          <h1 className="font-heading text-4xl font-semibold text-slate-900">
            Shipment {shipment?.trackingNumber ?? params.trackingNumber}
          </h1>
        </div>
        <div className="rounded-full border border-slate-200 px-4 py-2 text-xs text-slate-600">
          Last scan{" "}
          {shipment?.trackingEvents?.[0]
            ? new Date(shipment.trackingEvents[0].eventTime).toLocaleString()
            : "-"}
        </div>
      </div>

      <section className="mt-10 grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            {shipment?.status ? <StatusBadge status={shipment.status as any} /> : null}
            <span className="text-xs text-steel/60">
              ETA {shipment?.estimatedDeliveryAt ? new Date(shipment.estimatedDeliveryAt).toLocaleDateString() : "-"}
            </span>
          </div>
          <h2 className="font-heading text-2xl font-semibold text-slate-900">
            {shipment?.senderAddress?.city ?? "-"} to {shipment?.receiverAddress?.city ?? "-"}
          </h2>
          <p className="text-sm text-slate-600">
            Last scan:{" "}
            {shipment?.trackingEvents?.[0]
              ? `${shipment.trackingEvents[0].location} at ${new Date(
                  shipment.trackingEvents[0].eventTime
                ).toLocaleString()}`
              : "-"}
          </p>
          {delivered ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              Delivered{" "}
              {shipment?.proof?.deliveredAt ? new Date(shipment.proof.deliveredAt).toLocaleString() : "-"}. Signed by{" "}
              {shipment?.proof?.signatureName ?? "-"}.
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              Proof of delivery will be attached once received.
            </div>
          )}
        </div>
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-xl font-semibold text-slate-900">Tracking timeline</h3>
            <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Live</span>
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
          {delivered ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Proof of delivery</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-[1fr,0.7fr]">
                <div className="h-28 rounded-2xl bg-slate-50" />
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                  Signature: {shipment?.proof?.signatureName ?? "-"}
                  <div className="mt-2 text-xs text-slate-500">Photo captured at door.</div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
