export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-slate-500">About</p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-slate-900">Built for modern logistics.</h1>
      <p className="mt-4 text-slate-600">
        Cactus Logistics brings real-time visibility, operational control, and premium delivery
        experiences to shippers of every size.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { title: "Mission", detail: "Make every shipment transparent and predictable." },
          { title: "Coverage", detail: "North America with international expansions." },
          { title: "Trust", detail: "Secure, compliant, and enterprise-ready." }
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold text-slate-900">{item.title}</p>
            <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
