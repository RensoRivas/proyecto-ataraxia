import React, { useMemo, useState } from "react";
import { useInventory } from "../../context/InventoryContext";
import DashboardLayout from "../../components/layout/DashboardLayout";
import KpiCard from "../../components/ui/KpiCard";
import InventoryFilters from "./InventoryFilters";
import InventoryTable from "../../components/ui/InventoryTable";
import NewMaterialModal from "../../components/ui/NewMaterialModal";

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

export default function Dashboard() {
  const { materials, saveMaterial, deleteMaterial } = useInventory();
  const [filters, setFilters] = useState({ search: "", category: "", status: "" });
  const [page, setPage] = useState(1);
  const [newMaterialOpen, setNewMaterialOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState(null);

  const filteredMaterials = useMemo(
    () => applyFilters(materials, filters),
    [materials, filters]
  );

  const pageSize = 5;
  const pageCount = Math.max(1, Math.ceil(filteredMaterials.length / pageSize));
  const startIndex = (page - 1) * pageSize;
  const visibleMaterials = filteredMaterials.slice(startIndex, startIndex + pageSize);

  const totalMaterials = materials.length;
  const criticalCount = materials.filter((item) => item.status === "Crítico").length;
  const alertCount = materials.filter((item) => item.status === "Bajo").length;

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
    const confirmed = window.confirm(
      "¿Deseas eliminar este material del inventario?"
    );

    if (!confirmed) return;
    deleteMaterial(code);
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
            <h1 className="text-5xl font-bold tracking-tight text-slate-900">
              Gestión de Inventario
            </h1>

            <p className="mt-3 max-w-2xl text-base text-slate-500">
              Control centralizado de suministros y materias primas para obras activas.
            </p>
          </div>

          <button
            type="button"
            onClick={openNewMaterial}
            className="
              inline-flex
              items-center
              justify-center
              rounded-full
              bg-orange-500
              px-6
              py-4
              text-sm
              font-semibold
              text-white
              shadow-[0_18px_45px_-24px_rgba(249,115,22,0.9)]
              transition
              hover:bg-orange-600
            "
          >
            + REGISTRAR MATERIAL
          </button>
        </div>

        <div className="grid gap-6 xl:grid-cols-4">
          <KpiCard title="Total Materiales" value={String(totalMaterials)} badge="MENSUAL" />
          <KpiCard
            title="Stock Crítico"
            value={String(criticalCount)}
            badge="CRÍTICO"
            color="red"
          />
          <KpiCard
            title="En Alerta"
            value={String(alertCount)}
            badge="ALERTA"
            color="orange"
          />
          <KpiCard title="Alcance Proyectado" value="92%" badge="ESTADÍSTICA" />
        </div>

        <InventoryFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={clearFilters}
        />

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