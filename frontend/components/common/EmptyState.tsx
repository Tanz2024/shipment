export default function EmptyState({
  title,
  detail
}: {
  title: string;
  detail: string;
}) {
  return (
    <div className="grid place-items-center rounded-3xl border border-dashed border-forest-200 bg-white/60 p-10 text-center">
      <h3 className="font-heading text-2xl text-forest-900">{title}</h3>
      <p className="mt-2 text-sm text-steel/70">{detail}</p>
    </div>
  );
}
