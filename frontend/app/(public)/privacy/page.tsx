export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Privacy</p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-slate-900">Privacy policy.</h1>
      <p className="mt-4 text-slate-600">
        We protect shipment data, customer information, and tracking events with enterprise-grade security.
      </p>
      <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        <p>We only collect information necessary to fulfill shipments and provide support.</p>
        <p>Data is encrypted in transit and at rest across our infrastructure.</p>
        <p>Contact support for data access requests or privacy questions.</p>
      </div>
    </main>
  );
}
