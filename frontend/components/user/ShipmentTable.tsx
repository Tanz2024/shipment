import Link from "next/link";
import Badge from "../shared/Badge";

type ShipmentRow = {
  trackingNumber: string;
  receiverAddress?: { city: string; state?: string };
  status: string;
  estimatedDeliveryAt?: string | Date | null;
};

const formatEta = (value?: string | Date | null) => {
  if (!value) {
    return "—";
  }
  const date = typeof value === "string" ? new Date(value) : value;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export default function ShipmentTable({ shipments }: { shipments: ShipmentRow[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-[0.3em] text-slate-500">
          <tr>
            <th className="px-5 py-3">Tracking</th>
            <th className="px-5 py-3">Destination</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3">ETA</th>
            <th className="px-5 py-3">View</th>
          </tr>
        </thead>
        <tbody>
          {shipments.map((row, index) => (
            <tr
              key={row.trackingNumber}
              className={`border-t border-slate-200 hover:bg-slate-50 ${index % 2 === 1 ? "bg-slate-50/60" : ""}`}
            >
              <td className="px-5 py-4 font-semibold text-slate-900">{row.trackingNumber}</td>
              <td className="px-5 py-4 text-slate-600">
                {row.receiverAddress
                  ? `${row.receiverAddress.city}${row.receiverAddress.state ? `, ${row.receiverAddress.state}` : ""}`
                  : "—"}
              </td>
              <td className="px-5 py-4">
                <Badge tone={row.status === "DELIVERED" ? "success" : row.status === "EXCEPTION" ? "danger" : "default"}>
                  {row.status.replace(/_/g, " ")}
                </Badge>
              </td>
              <td className="px-5 py-4 text-slate-600">{formatEta(row.estimatedDeliveryAt)}</td>
              <td className="px-5 py-4">
                <Link href={`/portal/shipments/${row.trackingNumber}`} className="text-sm font-semibold text-slate-700">
                  View &gt;
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
