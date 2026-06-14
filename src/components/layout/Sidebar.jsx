import {
  Package,
  Building2,
  Truck,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-orange-600">
          ATARAXIA
        </h1>

        <p className="text-xs text-gray-500">
          Constructora S.A.C.
        </p>
      </div>

      {/* Menú */}
      <nav className="flex-1 p-4 space-y-2">

        <Link
          to="/inventory"
          className="
            w-full
            flex
            items-center
            gap-3
            bg-orange-600
            text-white
            px-4
            py-3
            rounded-lg
          "
        >
          <Package size={18} />
          Inventario
        </Link>

        <Link
          to="/projects"
          className="
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            text-gray-700
            hover:bg-gray-100
            rounded-lg
          "
        >
          <Building2 size={18} />
          Proyectos
        </Link>

        <Link
          to="/logistics"
          className="
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            text-gray-700
            hover:bg-gray-100
            rounded-lg
          "
        >
          <Truck size={18} />
          Logística
        </Link>

        <Link
          to="/reports"
          className="
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            text-gray-700
            hover:bg-gray-100
            rounded-lg
          "
        >
          <BarChart3 size={18} />
          Reportes
        </Link>

      </nav>

      {/* Footer */}
      <div className="p-4 border-t space-y-2">

        <button
          className="
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            text-gray-700
            hover:bg-gray-100
            rounded-lg
          "
        >
          <Settings size={18} />
          Ajustes
        </button>

        <button
          className="
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            text-red-500
            hover:bg-red-50
            rounded-lg
          "
        >
          <LogOut size={18} />
          Cerrar Sesión
        </button>

      </div>

    </aside>
  );
}