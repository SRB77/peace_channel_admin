import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

function resolveCellValue(row, col, index) {
  if (col.key === '__index') return index + 1;
  const value = row?.[col.key];
  if (value === null || value === undefined) return '';
  return String(value);
}

function normalizeFileName(fileName, extension) {
  const base = (fileName || 'export').replace(new RegExp(`\\.${extension}$`, 'i'), '');
  return `${base}.${extension}`;
}

export function exportToXLSX(rows = [], columns = [], fileName = 'export') {
  const sheetRows = rows.map((row, index) => {
    const obj = {};
    columns.forEach((col) => {
      obj[col.header] = resolveCellValue(row, col, index);
    });
    return obj;
  });

  const worksheet = XLSX.utils.json_to_sheet(sheetRows, {
    header: columns.map((col) => col.header),
  });
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  XLSX.writeFile(workbook, normalizeFileName(fileName, 'xlsx'));
}

export function exportToPDF(rows = [], columns = [], title = 'Report', fileName = 'export') {
  const orientation = columns.length > 6 ? 'landscape' : 'portrait';
  const doc = new jsPDF({ orientation, unit: 'pt', format: 'a4' });

  doc.setFontSize(15);
  doc.setTextColor(43, 58, 74);
  doc.text(title || 'Report', 40, 40);

  const head = [columns.map((col) => col.header)];
  const body = rows.map((row, index) =>
    columns.map((col) => resolveCellValue(row, col, index))
  );

  autoTable(doc, {
    head,
    body,
    startY: 56,
    styles: {
      fontSize: 8.5,
      cellPadding: 5,
      overflow: 'linebreak',
    },
    headStyles: {
      fillColor: [26, 42, 54],
      textColor: 255,
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [248, 249, 251],
    },
    margin: { left: 40, right: 40 },
  });

  doc.save(normalizeFileName(fileName, 'pdf'));
}
