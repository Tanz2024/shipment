import Link from "next/link";

export default function NavbarPublic() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-brand text-lg text-slate-900">
          Cactus Logistics
        </Link>
        <div className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
          <Link href="/" className="hover:text-slate-900">Home</Link>
          <Link href="/services" className="hover:text-slate-900">Services</Link>
          <Link href="/support" className="hover:text-slate-900">Support</Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            Login
          </Link>
          <Link
            href="/track"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Track now
          </Link>
        </div>
      </nav>
    </header>
  );
}
