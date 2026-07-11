import { Pencil, Trash2 } from "lucide-react";

const badgeStyles = {
  Disponible: "bg-emerald-100 text-emerald-700",
  Crítico: "bg-rose-100 text-rose-600",
  Bajo: "bg-orange-100 text-orange-700",
};

export default function InventoryTable({ materials, onEdit, onDelete, page, pageCount, onPageChange, startIndex, totalCount }) {
  const firstItem = totalCount === 0 ? 0 : startIndex + 1;
  const lastItem = startIndex + materials.length;
  const pageNumbers = Array.from({ length: pageCount }, (_, index) => index + 1).slice(0, 5);

  return (
    <div className="mt-6 overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse">
        <thead className="bg-slate-900 text-left text-xs uppercase tracking-[0.18em] text-slate-100">
          <tr>
            <th className="px-6 py-4">Código</th>
            <th className="px-6 py-4">Material</th>
            <th className="px-6 py-4">Categoría</th>
            <th className="px-6 py-4">Stock</th>
            <th className="px-6 py-4">Ubicación</th>
            <th className="px-6 py-4">Estado</th>
            <th className="px-6 py-4 text-center">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {materials.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-6 py-10 text-center text-slate-500">
                No se encontraron materiales para estos filtros.
              </td>
            </tr>
          ) : (
            materials.map((item) => (
              <tr key={item.code} className="border-b last:border-b-0 hover:bg-slate-50">
                <td className="px-6 py-5 font-semibold text-slate-900">{item.code}</td>
                <td className="px-6 py-5 text-slate-700">{item.name}</td>
                <td className="px-6 py-5 text-slate-600">{item.category}</td>
                <td className="px-6 py-5 font-semibold text-slate-900">{item.stock}</td>
                <td className="px-6 py-5 text-slate-600">{item.location}</td>
                <td className="px-6 py-5">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[item.status] ?? "bg-slate-100 text-slate-600"}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-5 text-center">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Editar material"
                      onClick={() => onEdit(item)}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label="Eliminar material"
                      onClick={() => onDelete(item.code)}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="flex flex-col gap-4 border-t border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm text-slate-500">
          Mostrando {firstItem} - {lastItem} de {totalCount} materiales registrados
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(Math.max(1, page - 1))}
            className="h-10 w-10 rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {"<"}
          </button>

          {pageNumbers.map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              onClick={() => onPageChange(pageNumber)}
              className={`h-10 min-w-[40px] rounded-2xl border px-4 text-sm font-semibold ${pageNumber === page ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-100"}`}
            >
              {pageNumber}
            </button>
          ))}

          <button
            type="button"
            disabled={page >= pageCount}
            onClick={() => onPageChange(Math.min(pageCount, page + 1))}
            className="h-10 w-10 rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {">"}
          </button>
        </div>
      </div>
    </div>
  );
}