export default function InventoryTable() {
  const materials = [
    {
      code: "MAT-001",
      name: 'Varilla Corrugada 1/2"',
      category: "Estructurales",
      stock: "450 UND",
      location: "Almacén Central A-12",
      status: "Disponible",
    },
    {
      code: "MAT-042",
      name: "Cemento Portland Tipo I",
      category: "Estructurales",
      stock: "15 BLS",
      location: "Silo Exterior Norte",
      status: "Crítico",
    },
    {
      code: "MAT-105",
      name: "Cable THW N°12 Azul",
      category: "Eléctricos",
      stock: "85 MTS",
      location: "Almacén B-04",
      status: "Bajo",
    },
    {
      code: "MAT-218",
      name: 'Tubo PVC Presión 1/2"',
      category: "Sanitarios",
      stock: "120 UND",
      location: "Patio de Materiales",
      status: "Disponible",
    },
  ];

  const getBadge = (status) => {
    switch (status) {
      case "Disponible":
        return "bg-green-100 text-green-700";
      case "Crítico":
        return "bg-red-100 text-red-600";
      case "Bajo":
        return "bg-orange-100 text-orange-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="bg-white rounded-xl border overflow-hidden mt-6">

      <table className="w-full">

        <thead className="bg-[#233554] text-white">
          <tr>
            <th className="text-left px-6 py-4">Código</th>
            <th className="text-left px-6 py-4">Material</th>
            <th className="text-left px-6 py-4">Categoría</th>
            <th className="text-left px-6 py-4">Stock</th>
            <th className="text-left px-6 py-4">Ubicación</th>
            <th className="text-left px-6 py-4">Estado</th>
            <th className="text-center px-6 py-4">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {materials.map((item) => (
            <tr
              key={item.code}
              className="border-b hover:bg-gray-50"
            >
              <td className="px-6 py-5 font-semibold">
                {item.code}
              </td>

              <td className="px-6 py-5">
                {item.name}
              </td>

              <td className="px-6 py-5">
                {item.category}
              </td>

              <td className="px-6 py-5 font-semibold">
                {item.stock}
              </td>

              <td className="px-6 py-5">
                {item.location}
              </td>

              <td className="px-6 py-5">
                <span
                  className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    ${getBadge(item.status)}
                  `}
                >
                  {item.status}
                </span>
              </td>

              <td className="px-6 py-5 text-center text-xl cursor-pointer">
                ⋮
              </td>
            </tr>
          ))}
        </tbody>

      </table>

      {/* Footer */}

      <div className="flex justify-between items-center px-6 py-4 border-t">

        <span className="text-sm text-gray-500">
          Mostrando 1 - 4 de 150 materiales registrados
        </span>

        <div className="flex gap-2">

          <button className="w-8 h-8 border rounded">
            {"<"}
          </button>

          <button className="w-8 h-8 bg-orange-500 text-white rounded">
            1
          </button>

          <button className="w-8 h-8 border rounded">
            2
          </button>

          <button className="w-8 h-8 border rounded">
            3
          </button>

          <button className="w-8 h-8 border rounded">
            {">"}
          </button>

        </div>

      </div>

    </div>
  );
}