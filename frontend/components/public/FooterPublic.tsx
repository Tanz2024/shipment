import Link from "next/link";

export default function FooterPublic() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-3">
        <div className="space-y-2">
          <p className="font-brand text-lg text-slate-900">Cactus Logistics</p>
          <p className="text-sm text-slate-600">
            Premium logistics for shipping, delivery, and fulfillment at scale.
          </p>
        </div>
        <div className="space-y-2 text-sm text-slate-600">
          <p className="uppercase tracking-[0.3em] text-slate-500">Coverage</p>
          <p>North America</p>
          <p>Europe corridor</p>
          <p>Asia-Pacific routes</p>
        </div>
        <div className="space-y-2 text-sm text-slate-600">
          <p className="uppercase tracking-[0.3em] text-slate-500">Support</p>
          <p>support@cactuslogistics.com</p>
          <p>+1 (555) 014-7800</p>
          <p>Denver, CO</p>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-4 text-xs text-slate-500">
          <p>© 2026 Cactus Logistics. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/about" className="hover:text-slate-900">About Us</Link>
            <Link href="/careers" className="hover:text-slate-900">Careers</Link>
            <Link href="/partners" className="hover:text-slate-900">Partners</Link>
            <Link href="/terms" className="hover:text-slate-900">Terms</Link>
            <Link href="/privacy" className="hover:text-slate-900">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
