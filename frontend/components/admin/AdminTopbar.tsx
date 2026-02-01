export default function AdminTopbar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Operations</p>
        <p className="font-heading text-2xl text-slate-900">Operations overview</p>
      </div>
      <div className="flex items-center gap-3">
        <input
          placeholder="Search tracking, customer, phone"
          className="rounded-full border border-slate-200 px-4 py-2 text-sm"
        />
        <div className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs text-white">
          <span className="h-2 w-2 rounded-full bg-status-delayed" />
          Dispatcher: Jae
        </div>
      </div>
    </div>
  );
}
