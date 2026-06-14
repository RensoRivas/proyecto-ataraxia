import { Search, RotateCcw } from "lucide-react";

export default function InventoryFilters() {
  return (
    <div className="bg-white rounded-xl border p-6 mt-6">

      <div className="grid grid-cols-3 gap-4">

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Filtrar por código o nombre..."
            className="
              w-full
              border
              rounded-lg
              py-3
              pl-10
              pr-4
            "
          />
        </div>

        <select className="border rounded-lg px-4 py-3">
          <option>Todas las categorías</option>
          <option>Estructurales</option>
          <option>Eléctricos</option>
          <option>Sanitarios</option>
        </select>

        <select className="border rounded-lg px-4 py-3">
          <option>Todos los estados</option>
          <option>Disponible</option>
          <option>Crítico</option>
          <option>Bajo</option>
        </select>

      </div>

      <button
        className="
          mt-4
          flex
          items-center
          gap-2
          px-4
          py-2
          bg-gray-100
          rounded-lg
          hover:bg-gray-200
        "
      >
        <RotateCcw size={16} />
        RESETEAR
      </button>

    </div>
  );
}