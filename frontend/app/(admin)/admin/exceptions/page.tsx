"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type ExceptionRow = {
  trackingNumber: string;
  trackingEvents?: { notes?: string | null; location?: string; eventTime: string }[];
  receiverAddress?: { city: string; state?: string };
};

export default function AdminExceptionsPage() {
  const [exceptions, setExceptions] = useState<ExceptionRow[]>([]);

  useEffect(() => {
    apiFetch<ExceptionRow[]>("/exceptions").then(setExceptions).catch(() => setExceptions([]));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Exceptions</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Delays and failed attempts</h1>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-[0.3em] text-slate-500">
            <tr>
              <th className="px-5 py-3">Shipment</th>
              <th className="px-5 py-3">Issue</th>
              <th className="px-5 py-3">Location</th>
              <th className="px-5 py-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {exceptions.map((row) => (
              <tr key={row.trackingNumber} className="border-t border-slate-200 hover:bg-slate-50">
                <td className="px-5 py-4 font-semibold text-slate-900">{row.trackingNumber}</td>
                <td className="px-5 py-4 text-slate-600">{row.trackingEvents?.[0]?.notes ?? "Exception"}</td>
                <td className="px-5 py-4 text-slate-600">
                  {row.receiverAddress
                    ? `${row.receiverAddress.city}${row.receiverAddress.state ? `, ${row.receiverAddress.state}` : ""}`
                    : "—"}
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {row.trackingEvents?.[0]?.eventTime
                    ? new Date(row.trackingEvents[0].eventTime).toLocaleTimeString()
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
