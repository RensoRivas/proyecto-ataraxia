import DashboardLayout from "../../components/layout/DashboardLayout";

export default function Reports() {
  const reports = [
    {
      title: "Inventario General",
      description: "Listado completo de materiales registrados",
    },
    {
      title: "Movimientos",
      description: "Entradas y salidas de materiales",
    },
    {
      title: "Stock Crítico",
      description: "Materiales con existencias bajas",
    },
    {
      title: "Materiales por Proyecto",
      description: "Consumo de materiales por obra",
    },
  ];

  return (
    <DashboardLayout>
      <div className="flex justify-between items-start mb-8">

        <div>
          <h1 className="text-5xl font-bold">
            Reportes
          </h1>

          <p className="text-gray-500 mt-2">
            Consulta y exportación de información.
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
          EXPORTAR PDF
        </button>

      </div>

      <div className="grid grid-cols-2 gap-6">

        {reports.map((report) => (
          <div
            key={report.title}
            className="
              bg-white
              border
              rounded-xl
              p-6
              shadow-sm
            "
          >
            <h3 className="text-xl font-bold mb-2">
              {report.title}
            </h3>

            <p className="text-gray-500 mb-6">
              {report.description}
            </p>

            <button
              className="
                bg-orange-500
                text-white
                px-4
                py-2
                rounded-lg
              "
            >
              Generar Reporte
            </button>
          </div>
        ))}

      </div>
    </DashboardLayout>
  );
}