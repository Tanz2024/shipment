export function Input({
  placeholder
}: {
  placeholder?: string;
}) {
  return (
    <input
      placeholder={placeholder}
      className="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
    />
  );
}
