import { Search, RotateCcw } from "lucide-react";

export default function InventoryFilters({ filters, onFilterChange, onReset }) {
  return (
    <section className="mt-6 rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid gap-4 lg:grid-cols-[1.8fr_1fr_1fr]">
        <label className="relative block">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            placeholder="Filtrar por código o nombre..."
            value={filters.search}
            onChange={(e) => onFilterChange("search", e.target.value)}
            className="
              w-full
              rounded-3xl
              border
              border-slate-200
              bg-slate-50
              py-4
              pl-12
              pr-4
              text-sm
              text-slate-700
              outline-none
              transition
              focus:border-orange-400
              focus:bg-white
            "
          />
        </label>

        <select
          value={filters.category}
          onChange={(e) => onFilterChange("category", e.target.value)}
          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-700 outline-none"
        >
          <option value="">Todas las categorías</option>
          <option value="Estructurales">Estructurales</option>
          <option value="Eléctricos">Eléctricos</option>
          <option value="Sanitarios">Sanitarios</option>
        </select>

        <select
          value={filters.status}
          onChange={(e) => onFilterChange("status", e.target.value)}
          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-700 outline-none"
        >
          <option value="">Todos los estados</option>
          <option value="Disponible">Disponible</option>
          <option value="Crítico">Crítico</option>
          <option value="Bajo">Bajo</option>
        </select>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="
          mt-5
          inline-flex
          items-center
          gap-2
          rounded-3xl
          border
          border-slate-200
          bg-slate-100
          px-5
          py-3
          text-sm
          font-semibold
          text-slate-700
          transition
          hover:bg-slate-200
        "
      >
        <RotateCcw size={16} />
        RESETEAR
      </button>
    </section>
  );
}