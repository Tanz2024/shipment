export default function ShipmentFilters() {
  return (
    <div className="grid gap-4 rounded-3xl border border-forest-100 bg-white/80 p-6 md:grid-cols-3">
      <input
        placeholder="Search by tracking number"
        className="rounded-2xl border border-forest-100 px-4 py-2 text-sm"
      />
      <select className="rounded-2xl border border-forest-100 px-4 py-2 text-sm">
        <option>Status</option>
        <option>In transit</option>
        <option>At port</option>
        <option>Customs hold</option>
      </select>
      <select className="rounded-2xl border border-forest-100 px-4 py-2 text-sm">
        <option>Mode</option>
        <option>Rail</option>
        <option>Ship</option>
        <option>Truck</option>
      </select>
    </div>
  );
}
