export default function TopMaterials({ items }) {
  const fallback = [
    { name: 'Fierro Corrugado 1/2"', pct: 85 },
    { name: 'Cemento Portland Tipo I', pct: 72 },
    { name: 'Cable Eléctrico 12AWG', pct: 48 },
  ];

  const displayItems = items && items.length > 0 ? items : fallback;

  return (
    <aside className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-slate-900">Materiales más utilizados</h3>

      <ul className="flex flex-col gap-4">
        {displayItems.map((it) => (
          <li key={it.code ?? it.name} className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">{it.name}</p>
            </div>

            <div className="ml-4 w-24 text-right text-sm text-slate-500">{it.pct}%</div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="mt-6 w-full rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-600 hover:bg-orange-50"
      >
        VER ANALÍTICAS COMPLETAS
      </button>
    </aside>
  );
}
