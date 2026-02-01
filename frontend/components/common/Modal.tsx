"use client";

export default function Modal({
  open,
  title,
  description,
  children,
  actionLabel,
  onClose,
  onAction
}: {
  open: boolean;
  title: string;
  description?: string;
  children?: React.ReactNode;
  actionLabel?: string;
  onClose?: () => void;
  onAction?: () => void;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6">
        <div className="space-y-2">
          <h3 className="font-heading text-2xl font-semibold text-slate-900">{title}</h3>
          {description ? <p className="text-sm text-slate-600">{description}</p> : null}
        </div>
        <div className="mt-4 space-y-3">{children}</div>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700"
          >
            Cancel
          </button>
          {actionLabel ? (
            <button
              onClick={onAction}
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              {actionLabel}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
