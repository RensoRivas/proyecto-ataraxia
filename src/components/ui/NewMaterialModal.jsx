import React, { useEffect, useState } from 'react';

const defaultState = {
  name: '',
  sku: '',
  category: '',
  brand: '',
  description: '',
  initialStock: 0,
  unit: 'UND',
  warehouse: 'almacen-central',
  reorderPoint: '',
};

export default function NewMaterialModal({ isOpen, onClose, onSave, initialMaterial }) {
  const [name, setName] = useState(defaultState.name);
  const [sku, setSku] = useState(defaultState.sku);
  const [category, setCategory] = useState(defaultState.category);
  const [brand, setBrand] = useState(defaultState.brand);
  const [description, setDescription] = useState(defaultState.description);
  const [initialStock, setInitialStock] = useState(defaultState.initialStock);
  const [unit, setUnit] = useState(defaultState.unit);
  const [warehouse, setWarehouse] = useState(defaultState.warehouse);
  const [reorderPoint, setReorderPoint] = useState(defaultState.reorderPoint);
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(initialMaterial);

  useEffect(() => {
    if (!isOpen) return;

    if (initialMaterial) {
      setName(initialMaterial.name || '');
      setSku(initialMaterial.sku || initialMaterial.code || '');
      setCategory(initialMaterial.category || '');
      setBrand(initialMaterial.brand || '');
      setDescription(initialMaterial.description || '');
      setInitialStock(Number(initialMaterial.initialStock ?? initialMaterial.stock?.split(' ')[0] ?? 0));
      setUnit(initialMaterial.unit || 'UND');
      setWarehouse(initialMaterial.warehouse || 'almacen-central');
      setReorderPoint(initialMaterial.reorderPoint || '');
      setErrors({});
    } else {
      setName(defaultState.name);
      setSku(defaultState.sku);
      setCategory(defaultState.category);
      setBrand(defaultState.brand);
      setDescription(defaultState.description);
      setInitialStock(defaultState.initialStock);
      setUnit(defaultState.unit);
      setWarehouse(defaultState.warehouse);
      setReorderPoint(defaultState.reorderPoint);
      setErrors({});
    }
  }, [isOpen, initialMaterial]);

  if (!isOpen) return null;

  function validate() {
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'El nombre es obligatorio.';
    if (!sku.trim()) nextErrors.sku = 'El SKU es obligatorio.';
    if (!category.trim()) nextErrors.category = 'La categoría es obligatoria.';
    if (!brand.trim()) nextErrors.brand = 'La marca es obligatoria.';
    if (initialStock === '' || initialStock === null || Number.isNaN(initialStock)) {
      nextErrors.initialStock = 'El stock inicial debe ser un número válido.';
    } else if (initialStock < 0) {
      nextErrors.initialStock = 'El stock inicial no puede ser negativo.';
    }
    if (!warehouse.trim()) nextErrors.warehouse = 'La ubicación es obligatoria.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const material = {
      code: initialMaterial?.code,
      name: name.trim(),
      sku: sku.trim(),
      category,
      brand: brand.trim(),
      description: description.trim(),
      initialStock: Number(initialStock),
      unit,
      warehouse,
      reorderPoint: reorderPoint.trim(),
    };

    if (onSave) onSave(material);
  }

  return (
    <div className="fixed inset-0 z-60 flex items-start justify-center p-6">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose}></div>

      <div className="relative w-full max-w-5xl bg-white rounded-lg shadow-2xl overflow-hidden">
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold">
                {isEditing ? 'Editar Material' : 'Registrar Nuevo Material'}
              </h2>
              <p className="text-sm text-gray-500">
                Ingrese los detalles técnicos y de stock del material.
              </p>
            </div>
            <button onClick={onClose} className="text-gray-500">✕</button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <section className="p-4 border rounded-md bg-gray-50">
                <h3 className="font-semibold mb-3">Información General</h3>
                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <input
                      placeholder="Ej. Cemento Portland Tipo I"
                      className="w-full p-3 border rounded-md"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    {errors.name ? <p className="mt-2 text-xs text-rose-600">{errors.name}</p> : null}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <input
                        placeholder="SKU-001"
                        className="w-full p-3 border rounded-md"
                        value={sku}
                        onChange={(e) => setSku(e.target.value)}
                      />
                      {errors.sku ? <p className="mt-2 text-xs text-rose-600">{errors.sku}</p> : null}
                    </div>
                    <div>
                      <select
                        className="w-full p-3 border rounded-md"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        <option value="">Seleccionar categoría</option>
                        <option value="Estructurales">Estructurales</option>
                        <option value="Eléctricos">Eléctricos</option>
                        <option value="Sanitarios">Sanitarios</option>
                      </select>
                      {errors.category ? <p className="mt-2 text-xs text-rose-600">{errors.category}</p> : null}
                    </div>
                  </div>

                  <div>
                    <input
                      placeholder="Ej. Aceros Arequipa S.A."
                      className="w-full p-3 border rounded-md"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                    />
                    {errors.brand ? <p className="mt-2 text-xs text-rose-600">{errors.brand}</p> : null}
                  </div>
                </div>
              </section>

              <section className="p-4 border rounded-md bg-gray-50">
                <h3 className="font-semibold mb-3">Observaciones Técnicas</h3>
                <textarea
                  placeholder="Especifique dimensiones, peso, resistencia..."
                  rows={5}
                  className="w-full p-3 border rounded-md"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </section>
            </div>

            <div className="space-y-4">
              <section className="p-4 border rounded-md bg-gray-50">
                <h3 className="font-semibold mb-3">Stock y Ubicación</h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <input
                        type="number"
                        min={0}
                        className="w-full p-3 border rounded-md"
                        value={initialStock}
                        onChange={(e) => setInitialStock(Number(e.target.value))}
                      />
                      {errors.initialStock ? <p className="mt-2 text-xs text-rose-600">{errors.initialStock}</p> : null}
                    </div>
                    <select
                      className="w-32 p-3 border rounded-md"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                    >
                      <option>UND</option>
                      <option>KG</option>
                      <option>MTS</option>
                      <option>BLS</option>
                    </select>
                  </div>

                  <div>
                    <select
                      className="w-full p-3 border rounded-md"
                      value={warehouse}
                      onChange={(e) => setWarehouse(e.target.value)}
                    >
                      <option value="almacen-central">Almacén Central - Lima</option>
                      <option value="obra-sur">Obra - Sur</option>
                    </select>
                    {errors.warehouse ? <p className="mt-2 text-xs text-rose-600">{errors.warehouse}</p> : null}
                  </div>

                  <input
                    placeholder="Punto de Reorden"
                    className="w-full p-3 border rounded-md"
                    value={reorderPoint}
                    onChange={(e) => setReorderPoint(e.target.value)}
                  />
                </div>
              </section>

              <div className="p-4 border rounded-md bg-gray-50">
                <div className="text-sm text-gray-500">
                  Capacidad de almacenaje: <strong>Alta disponibilidad</strong>
                </div>
              </div>

              <div className="flex gap-3 justify-end">
                <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md">
                  CANCELAR
                </button>
                <button type="submit" className="px-4 py-2 bg-orange-500 text-white rounded-md">
                  {isEditing ? 'GUARDAR CAMBIOS' : 'GUARDAR MATERIAL'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

