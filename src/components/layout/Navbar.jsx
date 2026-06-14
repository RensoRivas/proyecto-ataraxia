import { Search, Bell, Settings } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white border-b h-20 flex items-center justify-between px-8">

      <div className="relative">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Buscar materiales..."
          className="w-96 pl-12 pr-4 py-3 border rounded-full"
        />

      </div>

      <div className="flex items-center gap-6">

        <Bell size={20} />

        <Settings size={20} />

        <div className="text-right">

          <p className="font-semibold">
            Admin
          </p>

          <p className="text-xs text-gray-500">
            Supervisión General
          </p>

        </div>

      </div>

    </header>
  );
}