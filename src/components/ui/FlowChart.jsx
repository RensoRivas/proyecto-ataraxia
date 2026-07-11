export default function FlowChart({ labels = ['Lun','Mar','Mie','Jue','Vie','Sab'], entradas = [60,78,45,90,65,30], salidas = [30,55,70,40,80,25] }) {
  const max = Math.max(...entradas, ...salidas, 1);

  return (
    <section className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-slate-900">Flujo de Existencias</h3>

      <div className="flex gap-4">
        <svg viewBox={`0 0 ${labels.length * 40} 100`} className="w-full h-40">
          {labels.map((d, i) => {
            const x = i * 40 + 10;
            const hE = (entradas[i] / max) * 70;
            const hS = (salidas[i] / max) * 70;
            return (
              <g key={d}>
                <rect x={x} y={80 - hE} width={10} height={hE} fill="#fb923c" rx={2} />
                <rect x={x + 14} y={80 - hS} width={10} height={hS} fill="#60a5fa" rx={2} />
                <text x={x} y={95} fontSize={8} fill="#475569">{d}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
