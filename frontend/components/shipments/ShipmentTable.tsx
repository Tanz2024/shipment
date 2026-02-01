import StatusBadge, { Status } from "./StatusBadge";

const rows: Array<{
  id: string;
  route: string;
  mode: string;
  status: Status;
}> = [
  {
    id: "CACT-2047",
    route: "Denver -> Long Beach",
    mode: "Rail + Ship",
    status: "In transit"
  },
  {
    id: "CACT-3511",
    route: "Austin -> Savannah",
    mode: "Rail",
    status: "At port"
  },
  {
    id: "CACT-4129",
    route: "Seattle -> Oakland",
    mode: "Ship + Truck",
    status: "Customs hold"
  }
];

export default function ShipmentTable() {
  return (
    <div className="overflow-hidden rounded-3xl border border-forest-100 bg-white/90">
      <table className="w-full text-left text-sm">
        <thead className="bg-forest-50 text-xs uppercase tracking-[0.3em] text-forest-700">
          <tr>
            <th className="px-6 py-4">Shipment</th>
            <th className="px-6 py-4">Route</th>
            <th className="px-6 py-4">Mode</th>
            <th className="px-6 py-4">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-forest-100">
              <td className="px-6 py-4 font-semibold text-forest-900">{row.id}</td>
              <td className="px-6 py-4 text-steel/70">{row.route}</td>
              <td className="px-6 py-4 text-steel/70">{row.mode}</td>
              <td className="px-6 py-4">
                <StatusBadge status={row.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
