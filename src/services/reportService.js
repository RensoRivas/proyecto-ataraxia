export function formatCurrency(value) {
  return value.toLocaleString('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function getMaterialsByCode(materials) {
  return materials.reduce((acc, material) => {
    if (material?.code) acc[material.code] = material;
    return acc;
  }, {});
}

export function getCategoryOptions(materials) {
  return Array.from(new Set(materials.map((item) => item.category).filter(Boolean))).sort();
}

export function getProjectOptions(movements) {
  return Array.from(new Set(movements.map((movement) => movement.project).filter(Boolean))).sort();
}

export function applyReportFilters(movements, materials, filters) {
  const materialsByCode = getMaterialsByCode(materials);
  const now = new Date();
  const days = Number(filters.timeRange || '30');
  const threshold = new Date(now);
  threshold.setDate(threshold.getDate() - days);

  return movements.filter((movement) => {
    const movedAt = movement.date ? new Date(movement.date) : new Date(movement.createdAt);
    if (Number.isNaN(movedAt.getTime())) return false;
    if (movedAt < threshold) return false;

    if (filters.category && filters.category !== 'Todas las categorías') {
      const hasMatchingCategory = movement.lines.some((line) => {
        const material = materialsByCode[line.code];
        return material?.category === filters.category;
      });
      if (!hasMatchingCategory) return false;
    }

    if (filters.project && filters.project !== 'Todos los proyectos') {
      return movement.project === filters.project;
    }

    return true;
  });
}

export function getMonthlyFlowData(movements, monthsCount = 6) {
  const now = new Date();
  const buckets = [];

  for (let i = monthsCount - 1; i >= 0; i -= 1) {
    const current = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({
      month: current.toLocaleDateString('es-PE', { month: 'short' }).replace('.', ''),
      monthKey: `${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, '0')}`,
      entradas: 0,
      salidas: 0,
    });
  }

  movements.forEach((movement) => {
    const movementDate = movement.date ? new Date(movement.date) : new Date(movement.createdAt);
    if (Number.isNaN(movementDate.getTime())) return;
    const monthKey = `${movementDate.getFullYear()}-${String(movementDate.getMonth() + 1).padStart(2, '0')}`;
    const bucket = buckets.find((entry) => entry.monthKey === monthKey);
    if (!bucket) return;
    if (movement.type === 'entrada') bucket.entradas += 1;
    if (movement.type === 'salida') bucket.salidas += 1;
  });

  return buckets.map(({ month, entradas, salidas }) => ({ month, entradas, salidas }));
}

export function getCategoryDistribution(materials) {
  const counts = materials.reduce((acc, material) => {
    if (!material?.category) return acc;
    const value = Number(material.initialStock || 0);
    acc[material.category] = (acc[material.category] || 0) + value;
    return acc;
  }, {});

  const entries = Object.entries(counts).map(([category, total]) => ({ category, total }));
  const totalStock = entries.reduce((sum, next) => sum + next.total, 0) || 1;

  const topItems = entries
    .sort((a, b) => b.total - a.total)
    .slice(0, 3)
    .map((item) => ({
      ...item,
      percentage: Math.round((item.total / totalStock) * 100),
    }));

  return {
    distinctCategories: entries.length,
    topItems,
  };
}

export function buildReportHistoryRows(movements) {
  return movements.map((movement) => ({
    id: movement.id,
    name: `${movement.type === 'entrada' ? 'Reporte de Entrada' : 'Reporte de Salida'} ${movement.project ? `- ${movement.project}` : ''}`.trim(),
    date: formatDate(movement.date || movement.createdAt),
    by: movement.responsible || 'Sistema Logístico',
    status: 'Completado',
  }));
}

export function getKpiCards(materials, movements, totalStock) {
  const totalMovements = movements.length;
  const entries = movements.filter((movement) => movement.type === 'entrada').length;
  const exits = movements.filter((movement) => movement.type === 'salida').length;
  const materialAlerts = materials.filter((material) => material.status === 'Crítico' || material.status === 'Bajo').length;

  const efficiency = totalMovements === 0 ? 100 : Math.max(70, 100 - Math.round(Math.abs(entries - exits) * 12));
  const inventoryValue = Math.round(totalStock * 18);

  return [
    {
      title: 'Total Movimientos',
      value: String(totalMovements),
      subtitle: 'Mensual',
      color: 'orange',
    },
    {
      title: 'Valor Inventario',
      value: formatCurrency(inventoryValue),
      subtitle: 'Actualizado hace 2h',
      color: 'blue',
    },
    {
      title: 'Eficiencia Logística',
      value: `${efficiency}%`,
      subtitle: 'Sobre la meta (90%)',
      color: 'green',
    },
    {
      title: 'Alertas Pendientes',
      value: String(materialAlerts),
      subtitle: 'Requiere atención inmediata',
      color: 'red',
    },
  ];
}
