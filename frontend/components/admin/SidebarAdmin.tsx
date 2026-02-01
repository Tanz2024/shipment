import Link from "next/link";

const items = [
  { href: "/admin", label: "Ops Dashboard" },
  { href: "/admin/shipments", label: "Shipments" },
  { href: "/admin/assignments", label: "Assign Drivers" },
  { href: "/admin/status-updates", label: "Status Updates" },
  { href: "/admin/exceptions", label: "Exceptions" },
  { href: "/admin/users", label: "Users & Roles" }
];

export default function SidebarAdmin() {
  return (
    <aside className="border-r border-slate-200 bg-white px-5 py-8 text-slate-900">
      <Link href="/" className="font-brand text-lg">
        Cactus Ops
      </Link>
      <nav className="mt-8 space-y-2 text-sm">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-xl px-4 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
