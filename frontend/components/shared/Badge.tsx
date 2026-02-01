export default function Badge({
  children,
  tone = "default"
}: {
  children: React.ReactNode;
  tone?: "default" | "success" | "warning" | "danger";
}) {
  const tones: Record<typeof tone, string> = {
    default: "bg-slate-100 text-slate-700",
    success: "bg-status-delivered text-status-deliveredText",
    warning: "bg-status-delayed text-status-delayedText",
    danger: "bg-status-failed text-status-failedText"
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}
