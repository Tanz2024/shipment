"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { List, UserCircle } from "@phosphor-icons/react";
import SidebarUser from "@/components/user/SidebarUser";

export default function PortalShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchCurrentX = useRef<number | null>(null);

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
    touchCurrentX.current = event.touches[0].clientX;
  };

  const onTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    touchCurrentX.current = event.touches[0].clientX;
  };

  const onTouchEnd = () => {
    if (touchStartX.current === null || touchCurrentX.current === null) {
      return;
    }
    const deltaX = touchCurrentX.current - touchStartX.current;
    if (deltaX > 80) {
      setOpen(true);
    }
    if (deltaX < -80) {
      setOpen(false);
    }
    touchStartX.current = null;
    touchCurrentX.current = null;
  };

  const handleSignOut = () => {
    document.cookie = "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    setProfileOpen(false);
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
      <div className="flex min-h-screen">
        <SidebarUser
          className={`hidden md:block ${collapsed ? "w-20" : "w-64"}`}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
        />
        <div className="flex-1">
          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-600 md:hidden"
                aria-label="Open navigation"
              >
                <List size={18} weight="bold" />
              </button>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Customer portal</p>
                <p className="text-lg font-semibold text-slate-900">Your shipments</p>
              </div>
            </div>
            <div className="relative flex items-center gap-3">
              <span className="hidden text-xs text-slate-500 md:inline">Signed in as user</span>
              <button
                onClick={() => setProfileOpen((prev) => !prev)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700"
                aria-label="Open profile menu"
              >
                <UserCircle size={24} weight="bold" />
              </button>
              {profileOpen ? (
                <div className="absolute right-0 top-10 w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-lift">
                  <Link
                    href="/portal/settings"
                    className="block rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  >
                    Profile & Settings
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="mt-1 block w-full rounded-xl px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  >
                    Sign out
                  </button>
                </div>
              ) : null}
            </div>
          </div>
          <div className="px-6 py-8 md:px-8">{children}</div>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setOpen(false)} />
          <SidebarUser
            className="relative z-10 w-72"
            collapsed={false}
            footer={
              <div className="space-y-2">
                <Link
                  href="/portal/settings"
                  className="block rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600"
                >
                  Profile & Settings
                </Link>
                <button
                  onClick={() => setOpen(false)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600"
                >
                  Close menu
                </button>
              </div>
            }
          />
        </div>
      ) : null}
    </div>
  );
}
