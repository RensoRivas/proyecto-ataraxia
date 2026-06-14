export default function KpiCard({
  title,
  value,
  badge,
  color = "blue",
}) {
  return (
    <div
      className="
      bg-white
      rounded-xl
      border
      p-6
      shadow-sm
      min-h-[140px]
    "
    >
      <div className="flex justify-between items-center mb-6">
        <span
          className={`
            text-xs
            font-semibold
            px-3
            py-1
            rounded-full
            ${
              color === "red"
                ? "bg-red-100 text-red-600"
                : color === "orange"
                ? "bg-orange-100 text-orange-600"
                : "bg-slate-100 text-slate-600"
            }
          `}
        >
          {badge}
        </span>
      </div>

      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <h2 className="text-5xl font-bold mt-2">
        {value}
      </h2>
    </div>
  );
}