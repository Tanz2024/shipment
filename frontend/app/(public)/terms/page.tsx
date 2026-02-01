export default function TermsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Terms</p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-slate-900">Terms of service.</h1>
      <p className="mt-4 text-slate-600">
        These terms govern the use of the Cactus Logistics platform. For enterprise agreements,
        contract terms supersede this summary.
      </p>
      <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        <p>Use of the platform is subject to account approval and compliance requirements.</p>
        <p>Service levels and delivery timelines depend on shipment profile and lane coverage.</p>
        <p>Contact support for SLA documentation, liability limits, and customs guidance.</p>
      </div>
    </main>
  );
}
