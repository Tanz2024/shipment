import SidebarAdmin from "@/components/admin/SidebarAdmin";
import AdminTopbar from "@/components/admin/AdminTopbar";

export default function AdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[240px,1fr]">
        <SidebarAdmin />
        <div className="bg-slate-50 text-slate-900">
          <AdminTopbar />
          <div className="px-8 py-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
