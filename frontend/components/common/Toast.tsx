"use client";

export default function Toast({
  message,
  tone = "default",
  onClose
}: {
  message: string;
  tone?: "default" | "success" | "warning" | "danger";
  onClose?: () => void;
}) {
  const tones: Record<typeof tone, string> = {
    default: "border-slate-200 bg-white text-slate-900",
    success: "border-status-delivered bg-slate-50 text-slate-900",
    warning: "border-status-delayed bg-slate-50 text-slate-900",
    danger: "border-status-failed bg-slate-50 text-slate-900"
  };

  return (
    <div className={`flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-sm shadow-lift ${tones[tone]}`}>
      <span>{message}</span>
      {onClose ? (
        <button onClick={onClose} className="text-xs uppercase tracking-[0.3em] text-slate-500">
          Dismiss
        </button>
      ) : null}
    </div>
  );
}
