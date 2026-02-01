export default function PartnersPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Partners</p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-slate-900">Partner with Cactus.</h1>
      <p className="mt-4 text-slate-600">
        We work with carriers, fleet operators, and 3PL teams to expand coverage and improve delivery quality.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { title: "Carrier network", detail: "Integrate your fleet into our dispatch system." },
          { title: "Technology partners", detail: "Connect telematics, mapping, and route optimization." },
          { title: "Enterprise alliances", detail: "Co-deliver premium experiences for shared customers." }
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
