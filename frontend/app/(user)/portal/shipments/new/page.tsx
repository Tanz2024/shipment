import ShipmentForm from "@/components/user/ShipmentForm";

export default function PortalNewShipmentPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Create shipment</p>
        <h1 className="font-heading text-3xl font-semibold text-slate-900">New shipment</h1>
      </div>
      <ShipmentForm />
    </div>
  );
}
