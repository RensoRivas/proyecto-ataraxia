import React, { useEffect, useMemo, useState } from 'react'
import NewMaterialModal from './NewMaterialModal'

export default function MovementModal({ isOpen, onClose, onSubmit, inventoryMaterials = [], onSaveMaterial }){
  const [type, setType] = useState('entrada')
  const [responsible, setResponsible] = useState('')
  const [date, setDate] = useState('')
  const [project, setProject] = useState('')
  const [notes, setNotes] = useState('')
  const [selectedCode, setSelectedCode] = useState(inventoryMaterials[0]?.code || '')
  const [quantity, setQuantity] = useState(0)
  const [lines, setLines] = useState([])
  const [newMaterialOpen, setNewMaterialOpen] = useState(false)
  const [formError, setFormError] = useState('')
  const [lineError, setLineError] = useState('')

  const materialsList = useMemo(
    () =>
      inventoryMaterials.length > 0
        ? inventoryMaterials
        : [
            {
              code: "MAT-MOCK-001",
              name: "Material Temporal",
              initialStock: 0,
              unit: "UND",
              reorderPoint: "",
            },
          ],
    [inventoryMaterials]
  )

  const inventoryOptions = useMemo(
    () =>
      materialsList.map((material) => ({
        code: material.code,
        name: material.name,
        stock: Number(material.initialStock || 0),
        unit: material.unit || "UND",
      })),
    [materialsList]
  )

  useEffect(() => {
    if (!isOpen) return
    setSelectedCode(inventoryOptions[0]?.code || '')
  }, [isOpen, inventoryOptions])

  if(!isOpen) return null

  function resetForm() {
    setType('entrada')
    setResponsible('')
    setDate('')
    setProject('')
    setNotes('')
    setSelectedCode(inventoryOptions[0]?.code || '')
    setQuantity(0)
    setLines([])
    setFormError('')
    setLineError('')
  }

  function handleSubmit(e){
    e.preventDefault()

    if (!responsible.trim() || !date || !project.trim() || !lines.length) {
      setFormError('Complete todos los campos obligatorios y agregue al menos una línea.');
      return;
    }

    if (lines.some((line) => Number(line.qty) <= 0)) {
      setFormError('Las cantidades deben ser mayores a cero.');
      return;
    }

    const payload = {
      type,
      responsible,
      date,
      project,
      notes,
      lines,
    }

    if (onSubmit) {
      const accepted = onSubmit(payload)
      if (accepted === false) {
        setFormError('No se pudo registrar el movimiento. Verifique los datos y el stock disponible.');
        return;
      }
    }

    resetForm()
    onClose()
  }

  function handleAddLine() {
    if (!selectedCode) {
      setLineError('Seleccione un material antes de agregar la línea.');
      return;
    }

    if (Number(quantity) <= 0) {
      setLineError('La cantidad debe ser mayor a cero.');
      return;
    }

    const material = inventoryOptions.find((item) => item.code === selectedCode)
    if (!material) {
      setLineError('Material inválido.');
      return;
    }

    setLines((current) => {
      const existing = current.find((line) => line.code === selectedCode)
      if (existing) {
        return current.map((line) =>
          line.code === selectedCode
            ? { ...line, qty: line.qty + Number(quantity) }
            : line
        )
      }

      return [
        ...current,
        {
          code: selectedCode,
          name: material.name,
          qty: Number(quantity),
          unit: material.unit,
        },
      ]
    })

    setQuantity(0)
    setLineError('')
  }

  function handleRemoveLine(code) {
    setLines((current) => current.filter((line) => line.code !== code))
  }

  function openNewMaterial() {
    setNewMaterialOpen(true)
  }

  function closeNewMaterial() {
    setNewMaterialOpen(false)
  }

  function handleAddMaterial(m) {
    if (onSaveMaterial) {
      onSaveMaterial(m)
    }
    setNewMaterialOpen(false)
  }

  const totalWeight = lines.reduce((sum, line) => {
    const multiplier = line.unit === 'BLS' ? 40 : line.unit === 'MTS' ? 1 : line.unit === 'KG' ? 1 : 1.2
    return sum + Number(line.qty) * multiplier
  }, 0)

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-6">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose} />

      <div className="relative w-full max-w-6xl overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex flex-col lg:flex-row">
          <div className="w-full lg:w-2/3 p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold">Registrar Movimiento</h2>
                <p className="text-sm text-gray-500">Gestione el flujo de materiales de obra</p>
              </div>
              <button type="button" onClick={onClose} className="text-gray-500">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4">
              <div>
                <label className="text-sm text-gray-600">Tipo de Movimiento</label>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setType('entrada')}
                    className={`px-4 py-2 rounded-md ${type === 'entrada' ? 'bg-orange-500 text-white' : 'bg-gray-100'}`}
                  >
                    Entrada
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('salida')}
                    className={`px-4 py-2 rounded-md ${type === 'salida' ? 'bg-slate-800 text-white' : 'bg-gray-100'}`}
                  >
                    Salida
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600">Responsable</label>
                  <select
                    className="w-full mt-2 p-3 border rounded-md"
                    value={responsible}
                    onChange={(e) => setResponsible(e.target.value)}
                  >
                    <option value="">Seleccionar responsable</option>
                    <option value="juan">Juan Pérez</option>
                    <option value="maria">María Gómez</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm text-gray-600">Fecha</label>
                  <input
                    type="date"
                    className="w-full mt-2 p-3 border rounded-md"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600">Proyecto Destino/Origen</label>
                <select
                  className="w-full mt-2 p-3 border rounded-md"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                >
                  <option value="">Seleccionar proyecto</option>
                  <option value="edificio-norte">Edificio Corporativo Sur</option>
                  <option value="platinum">Edificio Platinum</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-600">Observaciones</label>
                <textarea
                  className="w-full mt-2 p-3 border rounded-md"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-4 mt-2">
                <button type="submit" className="px-5 py-3 rounded-md bg-orange-500 text-white font-semibold">
                  REGISTRAR MOVIMIENTO
                </button>
                <button type="button" onClick={onClose} className="px-4 py-3 rounded-md border">
                  Cancelar
                </button>
              </div>
            </form>
          </div>

          <div className="w-full lg:w-1/3 border-t lg:border-t-0 lg:border-l bg-gray-50 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Lista de Materiales</h3>
                <p className="text-sm text-gray-500">Artículos vinculados al movimiento actual</p>
              </div>
              <button
                type="button"
                onClick={openNewMaterial}
                className="rounded-md bg-slate-800 px-3 py-2 text-sm text-white"
              >
                Agregar Material
              </button>
            </div>

            {formError ? (
              <div className="mt-3 rounded-md bg-rose-50 p-3 text-sm text-rose-700">{formError}</div>
            ) : null}

            <div className="mt-4 grid gap-3">
              <div>
                <label className="block text-sm text-gray-600">Material</label>
                <select
                  className="w-full mt-2 rounded-md border p-3"
                  value={selectedCode}
                  onChange={(e) => setSelectedCode(e.target.value)}
                >
                  <option value="">Seleccionar material</option>
                  {inventoryOptions.map((option) => (
                    <option key={option.code} value={option.code}>
                      {option.name} ({option.stock} {option.unit})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-600">Cantidad</label>
                <input
                  type="number"
                  min={1}
                  className="w-full mt-2 rounded-md border p-3"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                />
                {lineError ? <p className="text-xs text-rose-600">{lineError}</p> : null}
              </div>

              <button
                type="button"
                onClick={handleAddLine}
                className="w-full rounded-md bg-orange-500 px-4 py-3 text-sm font-semibold text-white"
              >
                Agregar Línea
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border bg-white">
              <table className="w-full text-sm">
                <thead className="bg-slate-100 text-left text-xs uppercase tracking-[0.12em] text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Material</th>
                    <th className="px-4 py-3 text-center">Cantidad</th>
                    <th className="px-4 py-3 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-4 py-5 text-center text-slate-500">
                        No hay líneas agregadas.
                      </td>
                    </tr>
                  ) : (
                    lines.map((line) => (
                      <tr key={line.code} className="border-t">
                        <td className="px-4 py-4">{line.name}</td>
                        <td className="px-4 py-4 text-center">{line.qty} {line.unit}</td>
                        <td className="px-4 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleRemoveLine(line.code)}
                            className="text-sm font-semibold text-rose-600"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-md border bg-white p-3">
              <div className="flex justify-between text-sm">
                <span>TOTAL ITEMS</span>
                <strong>{lines.length}</strong>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span>PESO ESTIMADO</span>
                <strong>{totalWeight.toFixed(1)} Tons</strong>
              </div>
              <div className="mt-3 text-right">
                <button className="rounded-md border px-3 py-2">Vista Previa Guía</button>
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              <div className="flex items-center justify-between rounded-md border bg-white p-3">
                <div>
                  <div className="text-xs text-gray-500">CAPACIDAD ALMACÉN</div>
                  <div className="font-semibold">75% Ocupado</div>
                </div>
                <div className="w-24 overflow-hidden rounded-full bg-gray-200">
                  <div className="h-2 bg-orange-500" style={{ width: '75%' }} />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-md border bg-white p-3">
                <div>
                  <div className="text-xs text-gray-500">PENDIENTES HOY</div>
                  <div className="font-semibold">12 Despachos</div>
                </div>
                <div className="text-2xl text-gray-400">→</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NewMaterialModal
        isOpen={newMaterialOpen}
        onClose={closeNewMaterial}
        onSave={handleAddMaterial}
      />
    </div>
  )
}
