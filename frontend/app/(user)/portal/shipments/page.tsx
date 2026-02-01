"use client";

import { useEffect, useState } from "react";
import ShipmentTable from "@/components/user/ShipmentTable";
import { apiFetch } from "@/lib/api/client";
import { useDebounce } from "@/hooks/useDebounce";

type Shipment = {
  trackingNumber: string;
  status: string;
  estimatedDeliveryAt?: string | null;
  receiverAddress?: { city: string; state?: string };
};

export default function PortalShipmentsPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [tracking, setTracking] = useState("");
  const [status, setStatus] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [destination, setDestination] = useState("");

  const debouncedTracking = useDebounce(tracking);
  const debouncedDestination = useDebounce(destination);

  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedTracking) params.set("tracking", debouncedTracking);
    if (status) params.set("status", status);
    if (dateRange) params.set("dateRange", dateRange);
    if (debouncedDestination) params.set("destination", debouncedDestination);

    const query = params.toString();
    apiFetch<Shipment[]>(`/shipments${query ? `?${query}` : ""}`)
      .then(setShipments)
      .catch(() => setShipments([]));
  }, [debouncedTracking, status, dateRange, debouncedDestination]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Shipments</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Shipment list</h1>
      </div>

      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-4">
        <input
          value={tracking}
          onChange={(event) => setTracking(event.target.value)}
          className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
          placeholder="Search by tracking number"
        />
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
        >
          <option value="">Status</option>
          <option value="IN_TRANSIT">In transit</option>
          <option value="DELIVERED">Delivered</option>
          <option value="EXCEPTION">Delayed</option>
        </select>
        <select
          value={dateRange}
          onChange={(event) => setDateRange(event.target.value)}
          className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
        >
          <option value="">Date range</option>
          <option value="today">Today</option>
          <option value="last7">Last 7 days</option>
          <option value="last30">Last 30 days</option>
        </select>
        <input
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
          placeholder="Destination"
        />
      </div>

      <ShipmentTable shipments={shipments} />
    </div>
  );
}
