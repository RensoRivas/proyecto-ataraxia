import React, { useState, useEffect } from "react";

const defaultProject = {
  name: "",
  code: "",
  client: "",
  location: "",
  startDate: "",
  endDate: "",
  budget: "",
  projectType: "Residencial",
  status: "PENDIENTE",
  description: "",
};

export default function NewProjectModal({ isOpen, onClose, onSave, initialProject }) {
  const [project, setProject] = useState(defaultProject);

  useEffect(() => {
    if (!isOpen) return;
    setProject(initialProject ? { ...defaultProject, ...initialProject } : defaultProject);
  }, [isOpen, initialProject]);

  if (!isOpen) return null;

  function handleChange(key, value) {
    setProject((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (onSave) {
      onSave(project);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-6">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-4xl bg-white shadow-2xl">
        <div className="px-8 py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-orange-500">Registrar Nuevo Proyecto</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900">Complete los campos estructurales para iniciar el expediente de obra.</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-100"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <section className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">i</span>
                INFORMACIÓN GENERAL
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Nombre del Proyecto</label>
                  <input
                    type="text"
                    placeholder="Ej: Edificio Residencial Las Palmeras"
                    value={project.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Código / ID de Proyecto</label>
                  <input
                    type="text"
                    placeholder="PRJ-2024-001"
                    value={project.code}
                    onChange={(e) => handleChange("code", e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Cliente</label>
                  <input
                    type="text"
                    placeholder="Ej: Gonzales Constructora S.A."
                    value={project.client}
                    onChange={(e) => handleChange("client", e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Ubicación (Distrito / Provincia)</label>
                  <input
                    type="text"
                    placeholder="Ej: Miraflores, Lima"
                    value={project.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-orange-400"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">⌚</span>
                CRONOGRAMA Y PRESUPUESTO
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-3">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Fecha de Inicio</label>
                  <input
                    type="date"
                    value={project.startDate}
                    onChange={(e) => handleChange("startDate", e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Finalización Estimada</label>
                  <input
                    type="date"
                    value={project.endDate}
                    onChange={(e) => handleChange("endDate", e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-orange-400"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Presupuesto Total (S/)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={project.budget}
                    onChange={(e) => handleChange("budget", e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-orange-400"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">⚙️</span>
                DETALLES TÉCNICOS
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-3">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Tipo de Proyecto</label>
                  <select
                    value={project.projectType}
                    onChange={(e) => handleChange("projectType", e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-orange-400"
                  >
                    <option value="Residencial">Residencial</option>
                    <option value="Comercial">Comercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Infraestructura">Infraestructura</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">Estado Inicial</label>
                  <div className="mt-2 flex gap-3">
                    {[
                      { value: "PENDIENTE", label: "Pendiente" },
                      { value: "EN EJECUCIÓN", label: "En Ejecución" },
                    ].map((option) => (
                      <button
                        type="button"
                        key={option.value}
                        onClick={() => handleChange("status", option.value)}
                        className={`rounded-full px-5 py-3 text-sm font-semibold transition ${project.status === option.value ? "bg-orange-500 text-white" : "bg-white text-slate-700 border border-slate-200"}`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div />
              </div>

              <div className="mt-6">
                <label className="text-sm font-semibold text-slate-700">Descripción breve</label>
                <textarea
                  rows={5}
                  placeholder="Describa el alcance general del proyecto, hitos clave y requerimientos especiales..."
                  value={project.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-orange-400"
                />
              </div>
            </section>

            <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                CANCELAR
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-3xl bg-orange-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                GUARDAR PROYECTO
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
