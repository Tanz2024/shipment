import Link from "next/link";
import type { ReactNode } from "react";
import { Gear, House, List, Package, PlusCircle, Truck } from "@phosphor-icons/react";

const items = [
  { href: "/portal", label: "Dashboard", icon: House },
  { href: "/portal/shipments", label: "Shipments", icon: Package },
  { href: "/portal/shipments/new", label: "Create Shipment", icon: PlusCircle },
  { href: "/portal/pickups", label: "Pickup Requests", icon: Truck },
  { href: "/portal/settings", label: "Settings", icon: Gear }
];

export default function SidebarUser({
  className = "",
  footer,
  collapsed = false,
  onToggleCollapse
}: {
  className?: string;
  footer?: ReactNode;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}) {
  return (
    <aside className={`border-r border-slate-200 bg-white px-5 py-8 ${className}`}>
      <div className="flex items-center gap-3">
        {onToggleCollapse ? (
          <button
            onClick={onToggleCollapse}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-600"
            aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
          >
            <List size={16} weight="bold" />
          </button>
        ) : null}
        <Link href="/" className="flex items-center gap-2 font-brand text-lg text-slate-900">
          {collapsed ? "C" : "Cactus"}
        </Link>
      </div>
      <nav className="mt-8 space-y-2 text-sm">
        {items.map((item) => (
          <div key={item.href}>
            <Link
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <item.icon size={18} weight="bold" />
              </span>
              {collapsed ? null : <span>{item.label}</span>}
            </Link>
          </div>
        ))}
      </nav>
      {footer ? <div className="mt-8">{footer}</div> : null}
    </aside>
  );
}
