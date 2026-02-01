import OpsKpis from "@/components/admin/OpsKpis";
import OpsQueues from "@/components/admin/OpsQueues";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Ops dashboard</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">Operations overview</h1>
      </div>
      <OpsKpis />
      <OpsQueues />
    </div>
  );
}
