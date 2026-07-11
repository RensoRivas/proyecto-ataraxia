import React, { useEffect, useState } from 'react'

export default function ReportsFilters({ filters, categoryOptions, projectOptions, onApply }) {
  const [localFilters, setLocalFilters] = useState(filters)

  useEffect(() => {
    setLocalFilters(filters)
  }, [filters])

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
      <div>
        <label className="text-xs text-gray-500">Rango de fecha</label>
        <select
          className="w-full mt-2 p-3 border rounded-md bg-gray-50"
          value={localFilters.timeRange}
          onChange={(e) => setLocalFilters((current) => ({ ...current, timeRange: e.target.value }))}
        >
          <option value="7">Últimos 7 días</option>
          <option value="30">Últimos 30 días</option>
          <option value="365">Este año</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-gray-500">Categoría</label>
        <select
          className="w-full mt-2 p-3 border rounded-md bg-gray-50"
          value={localFilters.category}
          onChange={(e) => setLocalFilters((current) => ({ ...current, category: e.target.value }))}
        >
          {categoryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3">
        <div className="flex-1">
          <label className="text-xs text-gray-500">Proyecto</label>
          <select
            className="w-full mt-2 p-3 border rounded-md bg-gray-50"
            value={localFilters.project}
            onChange={(e) => setLocalFilters((current) => ({ ...current, project: e.target.value }))}
          >
            {projectOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="px-4 py-2 rounded-md bg-orange-100 text-orange-600"
          onClick={() => onApply(localFilters)}
        >
          Aplicar Filtros
        </button>
      </div>
    </div>
  )
}
