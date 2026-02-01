"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type Invoice = {
  id: string;
  total: string;
  status: string;
  dueAt?: string | null;
};

export default function PortalBillingPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    apiFetch<Invoice[]>("/billing/invoices").then(setInvoices).catch(() => setInvoices([]));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Billing</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Invoices</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {invoices.map((invoice) => (
          <div key={invoice.id} className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{invoice.id}</p>
            <p className="mt-3 text-xl font-semibold text-slate-900">
              ${Number(invoice.total).toFixed(2)}
            </p>
            <p className="text-sm text-slate-600">
              {invoice.status}
              {invoice.dueAt ? ` • Due ${new Date(invoice.dueAt).toLocaleDateString()}` : ""}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
