import React, { useMemo, useState } from 'react'

export default function ReportsHistoryTable({ rows = [] }) {
  const [page, setPage] = useState(1)
  const pageSize = 5

  const sortedRows = useMemo(
    () =>
      [...rows].sort((a, b) => {
        const dateA = new Date(a.date).getTime()
        const dateB = new Date(b.date).getTime()
        return dateB - dateA
      }),
    [rows]
  )

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize))
  const paginatedRows = useMemo(
    () => sortedRows.slice((page - 1) * pageSize, page * pageSize),
    [page, sortedRows]
  )

  function handlePrev() {
    setPage((current) => Math.max(1, current - 1))
  }

  function handleNext() {
    setPage((current) => Math.min(totalPages, current + 1))
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full table-auto text-left">
          <thead className="bg-slate-800 text-white text-sm">
            <tr>
              <th className="p-4">NOMBRE DEL REPORTE</th>
              <th className="p-4">FECHA</th>
              <th className="p-4">GENERADO POR</th>
              <th className="p-4">ESTADO</th>
              <th className="p-4">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRows.length > 0 ? (
              paginatedRows.map((r, i) => (
                <tr key={`${r.id}-${i}`} className="border-b hover:bg-gray-50">
                  <td className="p-4">{r.name}</td>
                  <td className="p-4">{r.date}</td>
                  <td className="p-4">{r.by}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        r.status === 'Completado'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <button className="text-orange-500">⇩</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="p-4 text-slate-500" colSpan="5">
                  No hay reportes disponibles para los filtros seleccionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
        <button
          type="button"
          onClick={handlePrev}
          disabled={page === 1}
          className="rounded-md border px-4 py-2 bg-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Anterior
        </button>
        <span>
          Página {page} de {totalPages}
        </span>
        <button
          type="button"
          onClick={handleNext}
          disabled={page === totalPages}
          className="rounded-md border px-4 py-2 bg-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Siguiente
        </button>
      </div>
    </div>
  )
}
