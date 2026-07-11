import React, { useMemo, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import NewProjectModal from "../../components/ui/NewProjectModal";

const initialProjectList = [
  {
    id: "PRJ-2024-001",
    name: "Edificio Platinum",
    category: "Residencial",
    location: "San Isidro, Lima",
    client: "Inmobiliaria Platinum S.A.",
    budget: "S/ 1,250,000",
    startDate: "2024-02-12",
    endDate: "2025-06-30",
    projectType: "Residencial",
    progress: 65,
    status: "EN EJECUCIÓN",
    description: "Proyecto residencial de altura con acabados premium.",
  },
  {
    id: "PRJ-2023-118",
    name: "Residencia Los Olivos",
    category: "Vivienda",
    location: "La Molina, Lima",
    client: "Familia Gonzales-Ruiz",
    budget: "S/ 480,000",
    startDate: "2023-05-10",
    endDate: "2024-01-25",
    projectType: "Residencial",
    progress: 100,
    status: "FINALIZADO",
    description: "Casa unifamiliar con áreas verdes y acabados personalizados.",
  },
  {
    id: "PRJ-2024-005",
    name: "Almacenes Industrial Sur",
    category: "Logística & Distribución",
    location: "Lurín, Lima",
    client: "Corporación Logi-Corp",
    budget: "S/ 2,800,000",
    startDate: "2024-08-01",
    endDate: "2025-03-15",
    projectType: "Industrial",
    progress: 15,
    status: "PENDIENTE",
    description: "Nave industrial con zona de carga y oficinas administrativas.",
  },
];

export default function Projects() {
  const [filters, setFilters] = useState({
    date: "",
    status: "",
    client: "",
  });
  const [projects, setProjects] = useState(initialProjectList);
  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const stats = [
    { label: "Total Proyectos", value: String(projects.length), badge: "+12%", badgeClass: "text-emerald-600 bg-emerald-100" },
    { label: "En Ejecución", value: String(projects.filter((project) => project.status === "EN EJECUCIÓN").length), badge: "", badgeClass: "text-slate-600 bg-slate-100" },
    { label: "Finalizados", value: String(projects.filter((project) => project.status === "FINALIZADO").length), badge: "", badgeClass: "text-slate-600 bg-slate-100" },
    { label: "Presupuesto Ejecutado", value: "S/ 4.2M", badge: "", badgeClass: "text-slate-600 bg-slate-100" },
  ];

  const statusClasses = {
    "EN EJECUCIÓN": "bg-amber-100 text-amber-700",
    FINALIZADO: "bg-emerald-100 text-emerald-700",
    PENDIENTE: "bg-slate-100 text-slate-700",
  };

  const handleChange = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ date: "", status: "", client: "" });
  };

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const matchesDate = !filters.date || project.startDate === filters.date;
        const matchesStatus = !filters.status || project.status === filters.status;
        const matchesClient =
          !filters.client || project.client.toLowerCase().includes(filters.client.toLowerCase());
        return matchesDate && matchesStatus && matchesClient;
      }),
    [projects, filters]
  );

  function openNewProject() {
    setEditingProject(null);
    setNewProjectOpen(true);
  }

  function closeNewProject() {
    setNewProjectOpen(false);
    setEditingProject(null);
  }

  function handleSaveProject(project) {
    const normalizedProject = {
      ...project,
      id: project.id || project.code || `PRJ-${String(projects.length + 1).padStart(3, "0")}`,
      progress: project.progress ?? (project.status === "FINALIZADO" ? 100 : project.status === "EN EJECUCIÓN" ? 45 : 0),
    };

    if (editingProject) {
      setProjects((current) =>
        current.map((item) => (item.id === editingProject.id ? { ...item, ...normalizedProject } : item))
      );
    } else {
      setProjects((current) => [normalizedProject, ...current]);
    }

    closeNewProject();
  }

  function handleEditProject(project) {
    setEditingProject(project);
    setNewProjectOpen(true);
  }

  function handleDeleteProject(projectId) {
    const confirmed = window.confirm("¿Deseas eliminar este proyecto?");
    if (!confirmed) return;
    setProjects((current) => current.filter((item) => item.id !== projectId));
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-5xl font-bold tracking-tight text-slate-900">
              Gestión de Proyectos
            </h1>
            <p className="mt-3 text-base text-slate-500">
              Control estructural y seguimiento de obras activas.
            </p>
          </div>

          <button
            type="button"
            onClick={openNewProject}
            className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-4 text-sm font-semibold text-white shadow-[0_18px_45px_-24px_rgba(249,115,22,0.9)] transition hover:bg-orange-600"
          >
            + NUEVO PROYECTO
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">{item.value}</p>
                </div>
                {item.badge ? (
                  <span className={`rounded-full px-3 py-1 text-sm font-semibold ${item.badgeClass}`}>{item.badge}</span>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 lg:grid-cols-4 lg:items-end">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Rango de Fecha</label>
              <input
                type="date"
                value={filters.date}
                onChange={(e) => handleChange("date", e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Estado</label>
              <select
                value={filters.status}
                onChange={(e) => handleChange("status", e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900"
              >
                <option value="">Todos los estados</option>
                <option value="EN EJECUCIÓN">En ejecución</option>
                <option value="FINALIZADO">Finalizado</option>
                <option value="PENDIENTE">Pendiente</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Cliente</label>
              <select
                value={filters.client}
                onChange={(e) => handleChange("client", e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900"
              >
                <option value="">Todos los clientes</option>
                <option value="Inmobiliaria Platinum S.A.">Inmobiliaria Platinum S.A.</option>
                <option value="Familia Gonzales-Ruiz">Familia Gonzales-Ruiz</option>
                <option value="Corporación Logi-Corp">Corporación Logi-Corp</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex h-12 items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Limpiar
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-sm text-slate-700">
              <thead className="bg-slate-100 text-left text-xs uppercase tracking-[0.2em] text-slate-500">
                <tr>
                  <th className="px-5 py-4">ID / CÓDIGO</th>
                  <th className="px-5 py-4">NOMBRE DEL PROYECTO</th>
                  <th className="px-5 py-4">UBICACIÓN</th>
                  <th className="px-5 py-4">CLIENTE</th>
                  <th className="px-5 py-4">PRESUPUESTO</th>
                  <th className="px-5 py-4">PROGRESO</th>
                  <th className="px-5 py-4">ESTADO</th>
                  <th className="px-5 py-4">ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="border-t border-slate-200 hover:bg-slate-50">
                    <td className="px-5 py-4 align-top font-semibold text-slate-900">{project.id}</td>
                    <td className="px-5 py-4 align-top">
                      <p className="font-semibold text-slate-900">{project.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{project.category}</p>
                    </td>
                    <td className="px-5 py-4 align-top">
                      <p className="text-slate-900">{project.location}</p>
                    </td>
                    <td className="px-5 py-4 align-top text-slate-700">{project.client}</td>
                    <td className="px-5 py-4 align-top font-semibold text-slate-900">{project.budget}</td>
                    <td className="px-5 py-4 align-top">
                      <div className="flex items-center gap-3">
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full rounded-full bg-orange-500" style={{ width: `${project.progress}%` }} />
                        </div>
                        <span className="whitespace-nowrap text-xs font-semibold text-slate-700">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 align-top">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[project.status] || "bg-slate-100 text-slate-700"}`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 align-top">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditProject(project)}
                          className="inline-flex h-10 items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(project.id)}
                          className="inline-flex h-10 items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">Mostrando 1 a {filteredProjects.length} de {projects.length} resultados</p>
            <div className="flex items-center gap-2">
              <button className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">Anterior</button>
              <button className="rounded-2xl border border-orange-500 bg-orange-500 px-4 py-2 text-sm font-semibold text-white">1</button>
              <button className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">2</button>
              <button className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">3</button>
              <button className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">Siguiente</button>
            </div>
          </div>
        </div>
      </div>

      <NewProjectModal
        isOpen={newProjectOpen}
        onClose={closeNewProject}
        onSave={handleSaveProject}
        initialProject={editingProject}
      />
    </DashboardLayout>
  );
}
