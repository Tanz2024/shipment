export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Contact</p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-slate-900">Talk to our team.</h1>
      <p className="mt-4 text-slate-600">
        Reach us for onboarding, support, and custom logistics programs.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Contact form</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <input className="rounded-2xl border border-slate-200 px-4 py-3 text-sm" placeholder="Full name" />
            <input className="rounded-2xl border border-slate-200 px-4 py-3 text-sm" placeholder="Email address" />
            <input className="md:col-span-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm" placeholder="Company" />
            <textarea
              className="md:col-span-2 min-h-[140px] rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              placeholder="Tell us about your shipping needs."
            />
            <button className="md:col-span-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white">
              Submit
            </button>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Direct contact</p>
          <p className="mt-3 text-sm text-slate-600">support@cactuslogistics.com</p>
          <p className="text-sm text-slate-600">+1 (555) 014-7800</p>
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-slate-500">Headquarters</p>
          <p className="mt-2 text-sm text-slate-600">Denver, CO</p>
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-slate-500">Hours</p>
          <p className="mt-2 text-sm text-slate-600">Mon–Fri, 8:00–18:00</p>
        </div>
      </div>
    </main>
  );
}
