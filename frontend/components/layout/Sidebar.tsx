import Link from "next/link";

const items = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/shipments", label: "Shipments" },
  { href: "/drivers", label: "Drivers" },
  { href: "/customers", label: "Customers" },
  { href: "/reports", label: "Reports" },
  { href: "/settings", label: "Settings" }
];

export default function Sidebar() {
  return (
    <aside className="flex h-full flex-col gap-6 border-r border-forest-100 bg-forest-900 px-6 py-8 text-clay">
      <Link href="/" className="font-heading text-xl">
        Cactus
      </Link>
      <nav className="space-y-2 text-sm">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-full px-4 py-2 text-clay/80 hover:bg-clay/10 hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto rounded-2xl border border-clay/20 bg-clay/10 p-4 text-xs">
        <p className="uppercase tracking-[0.3em] text-clay/60">Network</p>
        <p className="mt-2 text-sm font-semibold">12 active rail lanes</p>
        <p className="text-clay/70">4 vessels at port</p>
      </div>
    </aside>
  );
}
