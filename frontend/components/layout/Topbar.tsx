export default function Topbar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-forest-100 bg-white/90 px-6 py-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-forest-600">Operations</p>
        <p className="font-heading text-2xl text-forest-900">Control tower</p>
      </div>
      <div className="flex items-center gap-3">
        <input
          placeholder="Search shipments"
          className="rounded-full border border-forest-100 px-4 py-2 text-sm"
        />
        <div className="flex items-center gap-2 rounded-full bg-forest-900 px-4 py-2 text-xs text-clay">
          <span className="h-2 w-2 rounded-full bg-moss" />
          Operator: Jae
        </div>
      </div>
    </div>
  );
}
