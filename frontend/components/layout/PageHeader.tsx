export default function PageHeader({
  title,
  subtitle,
  action
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        {subtitle ? (
          <p className="text-xs uppercase tracking-[0.3em] text-forest-600">{subtitle}</p>
        ) : null}
        <h1 className="font-heading text-3xl text-forest-900">{title}</h1>
      </div>
      {action}
    </div>
  );
}
