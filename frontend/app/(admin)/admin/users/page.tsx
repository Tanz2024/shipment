"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

type Role = {
  id: string;
  name: string;
  description?: string | null;
  rolePermissions?: { permission: { key: string } }[];
};

export default function AdminUsersPage() {
  const [roles, setRoles] = useState<Role[]>([]);

  useEffect(() => {
    apiFetch<Role[]>("/roles").then(setRoles).catch(() => setRoles([]));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Users & roles</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Access control</h1>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-[0.3em] text-slate-500">
            <tr>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Description</th>
              <th className="px-5 py-3">Permissions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((row) => (
              <tr key={row.id} className="border-t border-slate-200 hover:bg-slate-50">
                <td className="px-5 py-4 font-semibold text-slate-900">{row.name}</td>
                <td className="px-5 py-4 text-slate-600">{row.description ?? "—"}</td>
                <td className="px-5 py-4 text-slate-600">
                  {row.rolePermissions?.map((perm) => perm.permission.key).join(", ") || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
