import React, { useMemo, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import KpiCard from '../../components/ui/kpiCard'
import ReportsChart from '../../components/ui/ReportsChart'
import ReportsHistoryTable from '../../components/ui/ReportsHistoryTable'
import ReportsFilters from './ReportsFilters'
import { useInventory } from '../../context/InventoryContext'
import {
  applyReportFilters,
  buildReportHistoryRows,
  getCategoryDistribution,
  getCategoryOptions,
  getKpiCards,
  getMonthlyFlowData,
  getProjectOptions,
} from '../../services/reportService'
import { exportMovementsToExcel, exportReportToPdf } from '../../services/reportExport'

export default function Reports() {
  const { materials, movements, totalStock } = useInventory()
  const [filters, setFilters] = useState({
    timeRange: '30',
    category: 'Todas las categorías',
    project: 'Todos los proyectos',
  })

  const filteredMovements = useMemo(
    () => applyReportFilters(movements, materials, filters),
    [movements, materials, filters]
  )

  const kpis = useMemo(
    () => getKpiCards(materials, filteredMovements, totalStock),
    [materials, filteredMovements, totalStock]
  )

  const chartData = useMemo(() => getMonthlyFlowData(filteredMovements), [filteredMovements])
  const distribution = useMemo(() => getCategoryDistribution(materials), [materials])
  const historyRows = useMemo(() => buildReportHistoryRows(filteredMovements), [filteredMovements])
  const categoryOptions = useMemo(
    () => ['Todas las categorías', ...getCategoryOptions(materials)],
    [materials]
  )
  const projectOptions = useMemo(
    () => ['Todos los proyectos', ...getProjectOptions(movements)],
    [movements]
  )

  function handleApplyFilters(updatedFilters) {
    setFilters(updatedFilters)
  }

  function handleExportExcel() {
    exportMovementsToExcel(filteredMovements, materials)
  }

  function handleExportPdf() {
    exportReportToPdf(filteredMovements, materials, filters)
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Reportes y Análisis</h1>
            <p className="text-gray-500">Monitoreo de indicadores clave y rendimiento logístico.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={handleExportExcel} className="px-4 py-2 border rounded-md bg-white">
              Exportar Excel
            </button>
            <button onClick={handleExportPdf} className="px-4 py-2 rounded-md bg-orange-500 text-white">
              Exportar PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {kpis.map((kpi, index) => (
            <KpiCard key={index} title={kpi.title} value={kpi.value} badge={kpi.subtitle} color={kpi.color} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold mb-3">Flujo Mensual de Entradas vs Salidas</h3>
            <p className="text-sm text-gray-500 mb-4">Balance de materiales por volumen mensual</p>
            <ReportsChart data={chartData} />
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold mb-3">Distribución</h3>
            <p className="text-sm text-gray-500 mb-4">Uso de materiales por categoría</p>
            <div className="flex items-center justify-center">
              <div className="w-40 h-40 rounded-full bg-gray-100 flex flex-col items-center justify-center text-center text-2xl font-bold">
                {distribution.distinctCategories}
                <span className="text-sm font-normal"> CATS</span>
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {distribution.topItems.map((item) => (
                <li key={item.category} className="flex justify-between">
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-orange-500"></span>
                    {item.category}
                  </span>
                  <span>{item.percentage}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <ReportsFilters
            filters={filters}
            categoryOptions={categoryOptions}
            projectOptions={projectOptions}
            onApply={handleApplyFilters}
          />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="font-semibold mb-4">Historial de Reportes Generados</h3>
          <ReportsHistoryTable rows={historyRows} />
        </div>
      </div>
    </DashboardLayout>
  )
}
