import PortalShell from "@/components/user/PortalShell";

export default function UserLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <PortalShell>{children}</PortalShell>
  );
}
