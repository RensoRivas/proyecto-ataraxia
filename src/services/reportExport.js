import { utils, writeFile } from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatCurrency, formatDate } from './reportService';


function buildMovementRows(movements) {
  return movements.map((movement) => ({
    id: movement.id,
    date: formatDate(movement.date || movement.createdAt),
    type: movement.type === 'entrada' ? 'Entrada' : 'Salida',
    project: movement.project || 'No asignado',
    responsible: movement.responsible || 'Sistema Logístico',
    items: movement.lines?.reduce((sum, line) => sum + Number(line.qty || 0), 0) || 0,
  }));
}

export function exportMovementsToExcel(movements, materials) {
  const worksheet = utils.json_to_sheet(
    buildMovementRows(movements).map((row) => ({
      'ID': row.id,
      'Fecha': row.date,
      'Tipo': row.type,
      'Proyecto': row.project,
      'Responsable': row.responsible,
      'Cantidad total': row.items,
    }))
  );

  const workbook = utils.book_new();
  utils.book_append_sheet(workbook, worksheet, 'Movimientos');

  const summaryWorksheet = utils.json_to_sheet([
    { Indicador: 'Movimientos totales', Valor: movements.length },
    { Indicador: 'Materiales registrados', Valor: materials.length },
    { Indicador: 'Valor aproximado inventario', Valor: formatCurrency(materials.reduce((total, mat) => total + Number(mat.initialStock || 0) * 18, 0)) },
  ]);
  utils.book_append_sheet(workbook, summaryWorksheet, 'Resumen');

  writeFile(workbook, 'reportes-logisticos.xlsx');
}

export function exportReportToPdf(movements, materials, filters) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const header = 'Reporte Logístico';
  doc.setFontSize(18);
  doc.text(header, 40, 50);
  doc.setFontSize(11);
  doc.text(`Generado: ${formatDate(new Date().toISOString())}`, 40, 72);
  doc.text(`Filtro: ${filters.timeRange} días / ${filters.category} / ${filters.project}`, 40, 90);

  const rows = buildMovementRows(movements).map((row) => [row.id, row.date, row.type, row.project, row.responsible, row.items]);

  autoTable(doc, {
    head: [['ID', 'Fecha', 'Tipo', 'Proyecto', 'Responsable', 'Cantidad total']],
    body: rows,
    startY: 120,
    styles: { fontSize: 9 },
    headStyles: { fillColor: [51, 65, 85] },
  });

  const totalMovements = movements.length;
  const totalItems = movements.reduce((sum, movement) => sum + (movement.lines?.reduce((sub, line) => sub + Number(line.qty || 0), 0) || 0), 0);
  doc.setFontSize(10);
  doc.text(`Movimientos totales: ${totalMovements}`, 40, doc.lastAutoTable.finalY + 30);
  doc.text(`Cantidad total de ítems: ${totalItems}`, 40, doc.lastAutoTable.finalY + 45);

  doc.save('reportes-logisticos.pdf');
}
