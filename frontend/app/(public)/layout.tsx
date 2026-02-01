import NavbarPublic from "@/components/public/NavbarPublic";
import FooterPublic from "@/components/public/FooterPublic";

export default function PublicLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <NavbarPublic />
      {children}
      <FooterPublic />
    </div>
  );
}
