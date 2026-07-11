import { Search, Bell, Settings } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white border-b h-20 flex items-center justify-between px-8">
      <div className="relative w-full max-w-2xl">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          placeholder="Buscar materiales, códigos o lotes..."
          className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-700 outline-none transition focus:border-orange-400 focus:bg-white"
        />
      </div>

      <div className="flex items-center gap-6">
        <Bell size={20} className="text-slate-500" />
        <Settings size={20} className="text-slate-500" />

        <div className="text-right">
          <p className="font-semibold text-slate-900">Admin</p>
          <p className="text-xs text-slate-500">Supervisión General</p>
        </div>
      </div>
    </header>
  );
}