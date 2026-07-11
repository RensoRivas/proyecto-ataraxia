import React, { useMemo, useState } from "react";
import { useInventory } from "../../context/InventoryContext";
import DashboardLayout from "../../components/layout/DashboardLayout";
import KpiCard from "../../components/ui/KpiCard";
import FlowChart from "../../components/ui/FlowChart";
import TopMaterials from "./TopMaterials";
import InventoryFilters from "../inventory/InventoryFilters";
import InventoryTable from "../../components/ui/InventoryTable";
import MovementModal from "../../components/ui/MovementModal";
import NewMaterialModal from "../../components/ui/NewMaterialModal";
import ErrorBoundary from "../../components/ui/ErrorBoundary";

function applyFilters(materials, filters) {
  return materials.filter((material) => {
    const search = filters.search.trim().toLowerCase();
    const matchesSearch =
      search.length === 0 ||
      material.name.toLowerCase().includes(search) ||
      material.code.toLowerCase().includes(search) ||
      material.sku.toLowerCase().includes(search);

    const matchesCategory =
      filters.category.length === 0 || material.category === filters.category;

    const matchesStatus =
      filters.status.length === 0 || material.status === filters.status;

    return matchesSearch && matchesCategory && matchesStatus;
  });
}

export default function Logistics() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [newMaterialOpen, setNewMaterialOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState(null);
  const [filters, setFilters] = useState({ search: "", category: "", status: "" });
  const [page, setPage] = useState(1);
  const { materials, movements, updateMaterialStock, saveMaterial, saveMovement, deleteMaterial } = useInventory();

  const filteredMaterials = useMemo(
    () => applyFilters(materials, filters),
    [materials, filters]
  );

  const totalStock = useMemo(
    () => materials.reduce((sum, item) => sum + Number(item.initialStock || 0), 0),
    [materials]
  );

  const criticalCount = materials.filter((item) => item.status === "Crítico").length;
  const alertCount = materials.filter((item) => item.status === "Bajo").length;

  const pageSize = 5;
  const pageCount = Math.max(1, Math.ceil(filteredMaterials.length / pageSize));
  const startIndex = (page - 1) * pageSize;
  const visibleMaterials = filteredMaterials.slice(startIndex, startIndex + pageSize);

  const lastSixDays = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (5 - index));
      return date.toLocaleDateString("es-PE", { weekday: "short" });
    });
  }, []);

  const movementChartData = useMemo(() => {
    const labels = lastSixDays;
    const entradas = Array(6).fill(0);
    const salidas = Array(6).fill(0);

    movements.forEach((movement) => {
      const date = new Date(movement.date || movement.createdAt);
      if (Number.isNaN(date.getTime())) return;

      const dayLabel = date.toLocaleDateString("es-PE", { weekday: "short" });
      const index = labels.indexOf(dayLabel);
      if (index === -1) return;

      movement.lines.forEach((line) => {
        const qty = Number(line.qty || 0);
        if (movement.type === "entrada") {
          entradas[index] += qty;
        } else {
          salidas[index] += qty;
        }
      });
    });

    return { labels, entradas, salidas };
  }, [lastSixDays, movements]);

  const topMaterials = useMemo(() => {
    const totals = movements.reduce((acc, movement) => {
      movement.lines.forEach((line) => {
        const key = `${line.code}|${line.name}`;
        acc[key] = (acc[key] || 0) + Number(line.qty || 0);
      });
      return acc;
    }, {});

    const totalQty = Object.values(totals).reduce((sum, qty) => sum + qty, 0);

    return Object.entries(totals)
      .map(([key, qty]) => {
        const [code, name] = key.split("|");
        return {
          code,
          name,
          pct: totalQty > 0 ? Math.round((qty / totalQty) * 100) : 0,
          qty,
        };
      })
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 3);
  }, [movements]);

  function handleOpen() {
    setModalOpen(true);
  }

  function handleClose() {
    setModalOpen(false);
  }

  function openNewMaterial() {
    setEditingMaterial(null);
    setNewMaterialOpen(true);
  }

  function closeNewMaterial() {
    setNewMaterialOpen(false);
    setEditingMaterial(null);
  }

  function handleSaveMaterial(material) {
    saveMaterial(material);
    closeNewMaterial();
  }

  function handleEditMaterial(material) {
    setEditingMaterial(material);
    setNewMaterialOpen(true);
  }

  function handleDeleteMaterial(code) {
    const confirmed = window.confirm("¿Eliminar material del inventario?");
    if (!confirmed) return;
    deleteMaterial(code);
  }

  function handleSubmit(payload) {
    if (!payload?.lines?.length) {
      return false;
    }

    const invalidExit = payload.type === "salida" && payload.lines.some((line) => {
      const material = materials.find((item) => item.code === line.code);
      return !material || Number(line.qty) > Number(material.initialStock || 0);
    });

    if (invalidExit) {
      return false;
    }

    saveMovement(payload);
    payload.lines.forEach((line) => {
      const delta = payload.type === "entrada" ? Number(line.qty) : -Number(line.qty);
      updateMaterialStock(line.code, delta);
    });

    setModalOpen(false);
    return true;
  }

  function handleFilterChange(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  }

  function clearFilters() {
    setFilters({ search: "", category: "", status: "" });
    setPage(1);
  }

  function handlePageChange(newPage) {
    setPage(newPage);
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">

        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              Control de Stock
            </h1>
            <p className="mt-2 text-base text-slate-500">
              Gestión y monitoreo de existencias para obras en curso y almacén central.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Exportar Reporte
            </button>

            <button
              type="button"
              onClick={handleOpen}
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-orange-600"
            >
              + NUEVO INGRESO
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <KpiCard title="Stock Total" value={String(totalStock)} badge="UND" />
          <KpiCard title="Alertas Críticas" value={String(criticalCount)} badge="CRÍTICO" color="red" />
          <KpiCard title="Stock Bajo" value={String(alertCount)} badge="ALERTA" color="orange" />
          <KpiCard title="Última Actualización" value="Hoy, 09:42 AM" badge="RELOJ" />
        </div>

        <InventoryFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={clearFilters}
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FlowChart />
          </div>

          <div className="lg:col-span-1">
            <TopMaterials items={topMaterials} />
          </div>
        </div>

        <InventoryTable
          materials={visibleMaterials}
          onEdit={handleEditMaterial}
          onDelete={handleDeleteMaterial}
          page={page}
          pageCount={pageCount}
          onPageChange={handlePageChange}
          startIndex={startIndex}
          totalCount={filteredMaterials.length}
        />

        <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Historial de Movimientos</h2>
              <p className="text-sm text-slate-500">Últimos movimientos registrados en logística</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-100 text-slate-700">
                <tr>
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-4 py-3">Tipo</th>
                  <th className="px-4 py-3">Proyecto</th>
                  <th className="px-4 py-3 text-right">Items</th>
                  <th className="px-4 py-3 text-right">Total Qty</th>
                </tr>
              </thead>
              <tbody>
                {movements.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-slate-500">No hay movimientos registrados.</td>
                  </tr>
                ) : (
                  movements.slice(0, 5).map((movement) => (
                    <tr key={movement.id} className="border-b border-slate-200 hover:bg-slate-50">
                      <td className="px-4 py-4 text-slate-700">{new Date(movement.date || movement.createdAt).toLocaleDateString('es-PE')}</td>
                      <td className="px-4 py-4 font-semibold text-slate-900 capitalize">{movement.type}</td>
                      <td className="px-4 py-4 text-slate-600">{movement.project}</td>
                      <td className="px-4 py-4 text-right text-slate-700">{movement.lines.length}</td>
                      <td className="px-4 py-4 text-right text-slate-700">{movement.lines.reduce((sum, line) => sum + Number(line.qty), 0)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <ErrorBoundary>
          <MovementModal
            isOpen={isModalOpen}
            onClose={handleClose}
            onSubmit={handleSubmit}
            inventoryMaterials={materials}
            onSaveMaterial={handleSaveMaterial}
          />
        </ErrorBoundary>

        <NewMaterialModal
          isOpen={newMaterialOpen}
          onClose={closeNewMaterial}
          onSave={handleSaveMaterial}
          initialMaterial={editingMaterial}
        />

      </div>
    </DashboardLayout>
  );
}
 