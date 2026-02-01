export default function Button({
  children,
  variant = "solid"
}: {
  children: React.ReactNode;
  variant?: "solid" | "outline";
}) {
  const styles =
    variant === "solid"
      ? "bg-slate-900 text-white"
      : "border border-slate-200 text-slate-700";
  return (
    <button className={`rounded-full px-4 py-2 text-sm font-semibold ${styles}`}>
      {children}
    </button>
  );
}
