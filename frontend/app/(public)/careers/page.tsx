export default function CareersPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Careers</p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-slate-900">Join the logistics team.</h1>
      <p className="mt-4 text-slate-600">
        Help us build the future of shipping. We are hiring across product, engineering, and operations.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {[
          { title: "Product Designer", detail: "Design premium logistics workflows and dashboards." },
          { title: "Ops Coordinator", detail: "Manage daily exceptions and driver assignments." },
          { title: "Backend Engineer", detail: "Build APIs for tracking, routing, and billing." },
          { title: "Customer Success", detail: "Support enterprise customers and onboarding." }
        ].map((role) => (
          <div key={role.title} className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold text-slate-900">{role.title}</p>
            <p className="mt-2 text-sm text-slate-600">{role.detail}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
