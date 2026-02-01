export type Status =
  | "CREATED"
  | "PICKED_UP"
  | "IN_TRANSIT"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "EXCEPTION"
  | "CANCELLED";

const statusStyles: Record<Status, string> = {
  CREATED: "bg-slate-100 text-slate-700",
  PICKED_UP: "bg-slate-200 text-slate-700",
  IN_TRANSIT: "bg-status-inTransit text-status-inTransitText",
  OUT_FOR_DELIVERY: "bg-status-inTransit text-status-inTransitText",
  DELIVERED: "bg-status-delivered text-status-deliveredText",
  EXCEPTION: "bg-status-delayed text-status-delayedText",
  CANCELLED: "bg-status-failed text-status-failedText"
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${statusStyles[status]}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}
