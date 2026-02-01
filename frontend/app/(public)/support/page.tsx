import Link from "next/link";

const faqs = [
  {
    question: "Where can I find my proof of delivery?",
    answer: "Proof of delivery appears on the tracking detail once a shipment is completed."
  },
  {
    question: "How do I reschedule a pickup?",
    answer: "Contact support with your tracking number and preferred pickup window."
  },
  {
    question: "What does an exception status mean?",
    answer: "An exception indicates a delay or issue that needs attention from our ops team."
  }
];

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Support</p>
          <h1 className="font-heading text-4xl font-semibold text-slate-900">We are here 24/7 for shipments.</h1>
          <p className="text-sm text-slate-600">
            Reach our support desk for tracking help, pickup requests, or delivery exceptions.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
            >
              Contact support
            </Link>
            <Link
              href="/track"
              className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700"
            >
              Track shipment
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Support lines</p>
          <p className="mt-3 text-sm text-slate-600">support@cactuslogistics.com</p>
          <p className="text-sm text-slate-600">+1 (555) 014-7800</p>
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-slate-500">Hours</p>
          <p className="mt-2 text-sm text-slate-600">Always on, 24/7/365</p>
        </div>
      </div>

      <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Contact form</p>
            <h2 className="font-heading text-3xl font-semibold text-slate-900">Tell us what you need.</h2>
          </div>
          <p className="text-sm text-slate-600">We respond within 2 hours during business days.</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input className="rounded-2xl border border-slate-200 px-4 py-3 text-sm" placeholder="Full name" />
          <input className="rounded-2xl border border-slate-200 px-4 py-3 text-sm" placeholder="Email address" />
          <input className="rounded-2xl border border-slate-200 px-4 py-3 text-sm" placeholder="Tracking number" />
          <input className="rounded-2xl border border-slate-200 px-4 py-3 text-sm" placeholder="Phone (optional)" />
          <textarea
            className="md:col-span-2 min-h-[140px] rounded-2xl border border-slate-200 px-4 py-3 text-sm"
            placeholder="How can we help?"
          />
          <div className="md:col-span-2 flex flex-wrap gap-3">
            <button className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white">
              Send request
            </button>
            <button className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700">
              View FAQs
            </button>
          </div>
        </div>
      </section>

      <section id="faq" className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">FAQ</p>
            <h2 className="font-heading text-3xl font-semibold text-slate-900">Answers to common questions</h2>
          </div>
          <Link href="/contact" className="text-sm font-semibold text-slate-700">
            Escalate to support
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm font-semibold text-slate-900">{faq.question}</p>
              <p className="mt-2 text-xs text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
