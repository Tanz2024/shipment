export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Services</p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-slate-900">Logistics services, end to end.</h1>
      <p className="mt-4 text-slate-600">
        Shipping, delivery, fulfillment, and fleet management designed for premium customer experiences.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Express",
            detail: "Priority sort lanes, dedicated dispatch, and proactive exception handling."
          },
          {
            title: "Standard",
            detail: "Cost-optimized shipping with reliable SLAs and full tracking visibility."
          },
          {
            title: "International",
            detail: "Cross-border delivery with customs documentation and compliance monitoring."
          },
          {
            title: "Freight",
            detail: "Heavy and oversized shipments with managed linehaul coordination."
          }
        ].map((service) => (
          <div key={service.title} className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{service.title}</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">{service.title} shipping</p>
            <p className="mt-2 text-sm text-slate-600">{service.detail}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
