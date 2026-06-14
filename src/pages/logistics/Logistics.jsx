import DashboardLayout from "../../components/layout/DashboardLayout";

export default function Logistics() {
  return (
    <DashboardLayout>
      <div className="flex justify-between items-start mb-8">

        <div>
          <h1 className="text-5xl font-bold">
            Gestión Logística
          </h1>

          <p className="text-gray-500 mt-2">
            Entradas y salidas de materiales.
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
          NUEVO MOVIMIENTO
        </button>

      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">

        <div className="bg-white border rounded-xl p-6">
          <p className="text-gray-500">Entradas Hoy</p>
          <h2 className="text-4xl font-bold mt-2">28</h2>
        </div>

        <div className="bg-white border rounded-xl p-6">
          <p className="text-gray-500">Salidas Hoy</p>
          <h2 className="text-4xl font-bold mt-2">16</h2>
        </div>

        <div className="bg-white border rounded-xl p-6">
          <p className="text-gray-500">Stock Bajo</p>
          <h2 className="text-4xl font-bold text-orange-500 mt-2">
            24
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-6">
          <p className="text-gray-500">
            Movimientos Totales
          </p>
          <h2 className="text-4xl font-bold mt-2">
            245
          </h2>
        </div>

      </div>

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-white border rounded-xl p-6">

          <h3 className="font-bold text-xl mb-6">
            Registrar Movimiento
          </h3>

          <div className="space-y-4">

            <select className="w-full border rounded-lg p-3">
              <option>Entrada</option>
              <option>Salida</option>
            </select>

            <input
              type="text"
              placeholder="Responsable"
              className="w-full border rounded-lg p-3"
            />

            <select className="w-full border rounded-lg p-3">
              <option>Proyecto Corporativo Sur</option>
              <option>Hospital Regional</option>
            </select>

            <textarea
              rows="4"
              placeholder="Observaciones"
              className="w-full border rounded-lg p-3"
            />

            <button
              className="
                w-full
                bg-orange-500
                text-white
                py-3
                rounded-lg
                font-semibold
              "
            >
              REGISTRAR MOVIMIENTO
            </button>

          </div>

        </div>

        <div className="bg-white border rounded-xl p-6">

          <h3 className="font-bold text-xl mb-6">
            Historial Reciente
          </h3>

          <div className="space-y-4">

            <div className="border rounded-lg p-4">
              Entrada de Cemento Portland
            </div>

            <div className="border rounded-lg p-4">
              Salida de Varilla Corrugada
            </div>

            <div className="border rounded-lg p-4">
              Entrada de Cable THW
            </div>

            <div className="border rounded-lg p-4">
              Salida de Tubo PVC
            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}