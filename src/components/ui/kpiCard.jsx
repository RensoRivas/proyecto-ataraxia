export default function KpiCard({ title, value, badge, color = "blue" }) {
  const badgeClasses =
    color === "red"
      ? "bg-red-100 text-red-700"
      : color === "orange"
      ? "bg-orange-100 text-orange-700"
      : "bg-slate-100 text-slate-700";

  return (
    <article className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${badgeClasses}`}
        >
          {badge}
        </span>
      </div>

      <p className="text-sm text-slate-500">{title}</p>
      <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
        {value}
      </h2>
    </article>
  );
}