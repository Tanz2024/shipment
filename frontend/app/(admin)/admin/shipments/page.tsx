"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Badge from "@/components/shared/Badge";
import Modal from "@/components/common/Modal";
import Toast from "@/components/common/Toast";
import { useToast } from "@/hooks/useToast";
import { apiFetch } from "@/lib/api/client";

type ShipmentRow = {
  trackingNumber: string;
  status: string;
  estimatedDeliveryAt?: string | null;
  customer?: { name?: string; phone?: string };
  receiverAddress?: { city: string; state?: string };
  currentHub?: { name?: string };
};

type Driver = { id: string; name: string };
type Hub = { id: string; name: string };

const statusTone = (status: string) => {
  if (status === "EXCEPTION") {
    return "danger";
  }
  if (status === "OUT_FOR_DELIVERY") {
    return "warning";
  }
  if (status === "DELIVERED") {
    return "success";
  }
  return "default";
};

export default function AdminShipmentsPage() {
  const [activeAction, setActiveAction] = useState<null | "assign" | "reroute" | "exception" | "print">(null);
  const [shipments, setShipments] = useState<ShipmentRow[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [hubs, setHubs] = useState<Hub[]>([]);
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [tracking, setTracking] = useState("");
  const [status, setStatus] = useState("");
  const [hub, setHub] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [driverId, setDriverId] = useState("");
  const [hubId, setHubId] = useState("");
  const [exceptionNotes, setExceptionNotes] = useState("");
  const toast = useToast();

  const selectedTracking = useMemo(
    () => Object.keys(selected).filter((key) => selected[key]),
    [selected]
  );

  useEffect(() => {
    apiFetch<Driver[]>("/drivers").then(setDrivers).catch(() => setDrivers([]));
    apiFetch<Hub[]>("/hubs").then(setHubs).catch(() => setHubs([]));
  }, []);

  const refreshShipments = () => {
    const params = new URLSearchParams();
    if (tracking) params.set("tracking", tracking);
    if (status) params.set("status", status);
    if (hub) params.set("hub", hub);
    if (dateRange) params.set("dateRange", dateRange);
    const query = params.toString();
    apiFetch<ShipmentRow[]>(`/shipments${query ? `?${query}` : ""}`)
      .then(setShipments)
      .catch(() => setShipments([]));
  };

  useEffect(() => {
    refreshShipments();
  }, [tracking, status, hub, dateRange]);

  const toggleAll = (checked: boolean) => {
    const next: Record<string, boolean> = {};
    shipments.forEach((row) => {
      next[row.trackingNumber] = checked;
    });
    setSelected(next);
  };

  const closeModal = () => setActiveAction(null);
  const handleAction = async () => {
    if (!selectedTracking.length) {
      toast.show("Select at least one shipment.");
      closeModal();
      return;
    }

    try {
      if (activeAction === "assign") {
        await Promise.all(
          selectedTracking.map((trackingNumber) =>
            apiFetch(`/shipments/${trackingNumber}/assign-driver`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ driverId })
            })
          )
        );
      }
      if (activeAction === "reroute") {
        await Promise.all(
          selectedTracking.map((trackingNumber) =>
            apiFetch(`/shipments/${trackingNumber}/reroute`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ hubId })
            })
          )
        );
      }
      if (activeAction === "exception") {
        await Promise.all(
          selectedTracking.map((trackingNumber) =>
            apiFetch(`/shipments/${trackingNumber}/exception`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ notes: exceptionNotes })
            })
          )
        );
      }

      toast.show("Bulk action applied.");
      refreshShipments();
      closeModal();
    } catch {
      toast.show("Bulk action failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Shipments</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Global shipments</h1>
      </div>

      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 lg:grid-cols-[1.2fr,0.8fr,0.6fr,0.6fr]">
        <input
          value={tracking}
          onChange={(event) => setTracking(event.target.value)}
          className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
          placeholder="Search tracking, customer, or phone"
        />
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
        >
          <option value="">Status</option>
          <option value="IN_TRANSIT">In transit</option>
          <option value="OUT_FOR_DELIVERY">Out for delivery</option>
          <option value="DELIVERED">Delivered</option>
          <option value="EXCEPTION">Exception</option>
        </select>
        <select
          value={hub}
          onChange={(event) => setHub(event.target.value)}
          className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
        >
          <option value="">Hub</option>
          {hubs.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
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
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm">
        <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Bulk actions</span>
        <button
          onClick={() => setActiveAction("assign")}
          className="rounded-full bg-cactus px-4 py-2 text-sm font-semibold text-white hover:bg-cactus-dark"
        >
          Assign driver
        </button>
        <button
          onClick={() => setActiveAction("reroute")}
          className="rounded-full border border-cactus px-4 py-2 text-sm text-cactus hover:bg-cactus-tint"
        >
          Reroute
        </button>
        <button
          onClick={() => setActiveAction("exception")}
          className="rounded-full border border-cactus px-4 py-2 text-sm text-cactus hover:bg-cactus-tint"
        >
          Mark exception
        </button>
        <button
          onClick={() => setActiveAction("print")}
          className="rounded-full border border-cactus px-4 py-2 text-sm text-cactus hover:bg-cactus-tint"
        >
          Print label
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-[0.3em] text-slate-500">
            <tr>
              <th className="px-5 py-3">
                <input type="checkbox" onChange={(event) => toggleAll(event.target.checked)} />
              </th>
              <th className="px-5 py-3">Tracking</th>
              <th className="px-5 py-3">Customer</th>
              <th className="px-5 py-3">Phone</th>
              <th className="px-5 py-3">Hub</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">ETA</th>
              <th className="px-5 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {shipments.map((row) => (
              <tr key={row.trackingNumber} className="border-t border-slate-200 hover:bg-slate-50">
                <td className="px-5 py-4">
                  <input
                    type="checkbox"
                    checked={Boolean(selected[row.trackingNumber])}
                    onChange={(event) =>
                      setSelected((prev) => ({ ...prev, [row.trackingNumber]: event.target.checked }))
                    }
                  />
                </td>
                <td className="px-5 py-4 font-semibold text-slate-900">{row.trackingNumber}</td>
                <td className="px-5 py-4 text-slate-600">{row.customer?.name ?? "—"}</td>
                <td className="px-5 py-4 text-slate-600">{row.customer?.phone ?? "—"}</td>
                <td className="px-5 py-4 text-slate-600">{row.currentHub?.name ?? "—"}</td>
                <td className="px-5 py-4">
                  <Badge tone={statusTone(row.status)}>{row.status.replace(/_/g, " ")}</Badge>
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {row.estimatedDeliveryAt ? new Date(row.estimatedDeliveryAt).toLocaleString() : "—"}
                </td>
                <td className="px-5 py-4">
                  <Link
                    href={`/admin/shipments/${row.trackingNumber}`}
                    className="text-sm font-semibold text-cactus hover:text-cactus-dark"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={activeAction !== null}
        title={
          activeAction === "assign"
            ? "Assign driver"
            : activeAction === "reroute"
            ? "Reroute shipments"
            : activeAction === "exception"
            ? "Mark exception"
            : "Print labels"
        }
        description="Apply bulk actions to selected shipments."
        actionLabel={activeAction === "print" ? undefined : "Confirm"}
        onClose={closeModal}
        onAction={activeAction === "print" ? undefined : handleAction}
      >
        {activeAction === "assign" ? (
          <select
            value={driverId}
            onChange={(event) => setDriverId(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
          >
            <option value="">Select driver</option>
            {drivers.map((driver) => (
              <option key={driver.id} value={driver.id}>
                {driver.name}
              </option>
            ))}
          </select>
        ) : null}
        {activeAction === "reroute" ? (
          <select
            value={hubId}
            onChange={(event) => setHubId(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
          >
            <option value="">Select hub</option>
            {hubs.map((hubItem) => (
              <option key={hubItem.id} value={hubItem.id}>
                {hubItem.name}
              </option>
            ))}
          </select>
        ) : null}
        {activeAction === "exception" ? (
          <textarea
            value={exceptionNotes}
            onChange={(event) => setExceptionNotes(event.target.value)}
            className="min-h-[100px] w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
            placeholder="Exception notes"
          />
        ) : null}
        {activeAction === "print" ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            Print jobs are queued from the shipment detail screen.
          </div>
        ) : null}
      </Modal>

      {toast.message ? (
        <div className="fixed right-6 top-6 z-50">
          <Toast message={toast.message} tone="success" onClose={toast.clear} />
        </div>
      ) : null}
    </div>
  );
}
