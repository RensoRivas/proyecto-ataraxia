import React, { createContext, useContext, useMemo, useState } from "react";

const InventoryContext = createContext(null);

const initialMaterials = [
  {
    code: "MAT-001",
    name: 'Varilla Corrugada 1/2"',
    category: "Estructurales",
    stock: "450 UND",
    location: "Almacén Central A-12",
    status: "Disponible",
    sku: "VAR-001",
    brand: "Constructiva S.A.",
    description: "Acero corrugado para columnas y muros.",
    warehouse: "almacen-central",
    reorderPoint: "100",
    initialStock: 450,
    unit: "UND",
  },
  {
    code: "MAT-042",
    name: "Cemento Portland Tipo I",
    category: "Estructurales",
    stock: "15 BLS",
    location: "Silo Exterior Norte",
    status: "Crítico",
    sku: "CEM-042",
    brand: "Cementos Pacasmayo",
    description: "Cemento Portland para encofrados y estructuras.",
    warehouse: "almacen-central",
    reorderPoint: "20",
    initialStock: 15,
    unit: "BLS",
  },
  {
    code: "MAT-105",
    name: "Cable THW N°12 Azul",
    category: "Eléctricos",
    stock: "85 MTS",
    location: "Almacén B-04",
    status: "Bajo",
    sku: "CAB-105",
    brand: "Electrosur",
    description: "Cable THW para instalaciones eléctricas interiores.",
    warehouse: "obra-sur",
    reorderPoint: "50",
    initialStock: 85,
    unit: "MTS",
  },
  {
    code: "MAT-218",
    name: 'Tubo PVC Presión 1/2"',
    category: "Sanitarios",
    stock: "120 UND",
    location: "Patio de Materiales",
    status: "Disponible",
    sku: "PVC-218",
    brand: "AquaCan",
    description: "Tubo PVC para red de agua potable.",
    warehouse: "almacen-central",
    reorderPoint: "40",
    initialStock: 120,
    unit: "UND",
  },
];

function determineStatus(initialStock, reorderPoint) {
  const stock = Number(initialStock || 0);
  const reorder = Number(reorderPoint || 0);

  if (stock <= 0) return "Crítico";
  if (reorder > 0) {
    if (stock <= reorder) return "Crítico";
    if (stock <= reorder + 20) return "Bajo";
    return "Disponible";
  }

  if (stock <= 10) return "Crítico";
  if (stock <= 50) return "Bajo";
  return "Disponible";
}

function getLocationLabel(warehouse) {
  return warehouse === "obra-sur" ? "Obra - Sur" : "Almacén Central";
}

export function InventoryProvider({ children }) {
  const [materials, setMaterials] = useState(initialMaterials);
  const [movements, setMovements] = useState([]);

  const totalStock = useMemo(
    () => materials.reduce((sum, material) => sum + Number(material.initialStock || 0), 0),
    [materials]
  );

  function saveMaterial(material) {
    const nextMaterial = {
      ...material,
      code: material.code || material.sku || `MAT-${String(materials.length + 1).padStart(3, "0")}`,
      initialStock: Number(material.initialStock),
      unit: material.unit || "UND",
      stock: `${Number(material.initialStock)} ${material.unit || "UND"}`,
      location: getLocationLabel(material.warehouse),
      status: determineStatus(Number(material.initialStock), Number(material.reorderPoint || 0)),
      reorderPoint: material.reorderPoint || "",
    };

    setMaterials((current) => {
      if (material.code) {
        return current.map((existing) =>
          existing.code === nextMaterial.code ? { ...existing, ...nextMaterial } : existing
        );
      }

      return [nextMaterial, ...current];
    });
  }

  function deleteMaterial(code) {
    setMaterials((current) => current.filter((item) => item.code !== code));
  }

  function saveMovement(movement) {
    const nextMovement = {
      id: `MOV-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      ...movement,
    };
    setMovements((current) => [nextMovement, ...current]);
  }

  function updateMaterialStock(code, delta) {
    setMaterials((current) =>
      current.map((item) => {
        if (item.code !== code) return item;

        const nextStock = Math.max(0, Number(item.initialStock || 0) + Number(delta || 0));
        return {
          ...item,
          initialStock: nextStock,
          stock: `${nextStock} ${item.unit}`,
          status: determineStatus(nextStock, Number(item.reorderPoint || 0)),
        };
      })
    );
  }

  return (
    <InventoryContext.Provider
      value={{
        materials,
        movements,
        totalStock,
        saveMaterial,
        saveMovement,
        deleteMaterial,
        updateMaterialStock,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error("useInventory must be used within an InventoryProvider");
  }
  return context;
}
