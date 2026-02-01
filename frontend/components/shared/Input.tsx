export default function Input({
  placeholder,
  type = "text"
}: {
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      placeholder={placeholder}
      type={type}
      className="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
    />
  );
}
