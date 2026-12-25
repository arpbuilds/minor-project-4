export default function Loading({ label = "Loading products..." }) {
  return (
    <div
      className="flex min-h-52 flex-col items-center justify-center gap-3 text-sm text-slate-500"
      role="status"
    >
      <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-slate-200 border-t-brand-600" />
      {label}
    </div>
  );
}
