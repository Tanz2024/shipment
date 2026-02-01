export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Reports</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Operational analytics</h1>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-600">Download reports by hub, service, and exception type.</p>
      </div>
    </div>
  );
}
