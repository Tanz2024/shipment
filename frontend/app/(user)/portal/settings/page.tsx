"use client";

import { useState } from "react";

export default function PortalSettingsPage() {
  const [name, setName] = useState("User");
  const [email, setEmail] = useState("user@cactus.local");
  const [phone, setPhone] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Profile & settings</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Account preferences</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Profile</p>
          <div className="grid gap-3 md:grid-cols-2">
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Full name"
            />
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Email address"
            />
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="md:col-span-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm"
              placeholder="Phone number"
            />
          </div>
          <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
            Save changes
          </button>
        </div>

        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Notifications</p>
          <div className="space-y-3 text-sm text-slate-600">
            <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              Shipment status updates
              <input type="checkbox" defaultChecked />
            </label>
            <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              Pickup confirmations
              <input type="checkbox" defaultChecked />
            </label>
            <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              Billing alerts
              <input type="checkbox" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
