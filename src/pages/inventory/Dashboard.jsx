import DashboardLayout from "../../components/layout/DashboardLayout";
import KpiCard from "../../components/ui/KpiCard";
import InventoryFilters from "./InventoryFilters";
import InventoryTable from "../../components/ui/InventoryTable";

export default function Dashboard() {
  return (
    <DashboardLayout>
      {/* Encabezado */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-5xl font-bold">
            Gestión de Inventario
          </h1>

          <p className="text-gray-500 mt-2">
            Control centralizado de suministros y materias primas.
          </p>
        </div>

        <button
          className="
            bg-orange-500
            hover:bg-orange-600
            text-white
            px-6
            py-4
            rounded-xl
            font-semibold
            shadow-sm
            transition
          "
        >
          REGISTRAR MATERIAL
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mt-8">

        <KpiCard
          title="Total Materiales"
          value="1,284"
          badge="MENSUAL"
        />

        <KpiCard
          title="Stock Crítico"
          value="12"
          badge="CRÍTICO"
          color="red"
        />

        <KpiCard
          title="En Alerta"
          value="45"
          badge="ALERTA"
          color="orange"
        />

        <KpiCard
          title="Alcance Proyectado"
          value="92%"
          badge="ESTADÍSTICA"
        />

      </div>

      {/* Filtros */}
      <InventoryFilters />
      <InventoryTable />

    </DashboardLayout>
  );
}