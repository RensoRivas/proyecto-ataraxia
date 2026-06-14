import DashboardLayout from "../../components/layout/DashboardLayout";

export default function Projects() {
  const projects = [
    {
      name: "Edificio Corporativo Sur",
      manager: "Juan Pérez",
      status: "En ejecución",
      progress: 75,
    },
    {
      name: "Hospital Regional",
      manager: "María Díaz",
      status: "Planificación",
      progress: 15,
    },
    {
      name: "Condominio Los Álamos",
      manager: "Carlos Vega",
      status: "Finalizado",
      progress: 100,
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "En ejecución":
        return "bg-orange-100 text-orange-600";
      case "Planificación":
        return "bg-blue-100 text-blue-600";
      case "Finalizado":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <DashboardLayout>
      {/* Encabezado */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-5xl font-bold">
            Gestión de Proyectos
          </h1>

          <p className="text-gray-500 mt-2">
            Administración de obras y proyectos activos.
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
          "
        >
          NUEVO PROYECTO
        </button>
      </div>

      {/* Tarjetas */}
      <div className="grid grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.name}
            className="
              bg-white
              border
              rounded-xl
              p-6
              shadow-sm
            "
          >
            <div className="flex justify-between items-start">
              <h2 className="font-bold text-xl">
                {project.name}
              </h2>

              <span
                className={`
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  font-semibold
                  ${getStatusColor(project.status)}
                `}
              >
                {project.status}
              </span>
            </div>

            <p className="text-gray-500 mt-4">
              Responsable:
            </p>

            <p className="font-medium">
              {project.manager}
            </p>

            <div className="mt-6">
              <div className="flex justify-between mb-2">
                <span>Avance</span>
                <span>{project.progress}%</span>
              </div>

              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-500"
                  style={{
                    width: `${project.progress}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}