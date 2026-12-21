import { FileSpreadsheet, FileText } from 'lucide-react';

export default function ExportButtons({ onExportXLSX, onExportPDF, disabled = false }) {
  return (
    <div
      className="export-buttons"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        flexWrap: 'wrap',
      }}
    >
      <button
        type="button"
        className="btn-export-xlsx"
        onClick={onExportXLSX}
        disabled={disabled}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '7px',
          padding: '8px 14px',
          fontSize: '13px',
          fontWeight: 500,
          color: '#3fb68b',
          backgroundColor: '#ffffff',
          border: '1px solid #3fb68b',
          borderRadius: '6px',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.55 : 1,
          transition: 'background-color 0.15s ease, color 0.15s ease',
        }}
      >
        <FileSpreadsheet size={16} />
        <span>Download XLSX</span>
      </button>

      <button
        type="button"
        className="btn-export-pdf"
        onClick={onExportPDF}
        disabled={disabled}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '7px',
          padding: '8px 14px',
          fontSize: '13px',
          fontWeight: 500,
          color: '#ffffff',
          backgroundColor: '#3fb68b',
          border: '1px solid #3fb68b',
          borderRadius: '6px',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.55 : 1,
          transition: 'opacity 0.15s ease',
        }}
      >
        <FileText size={16} />
        <span>Download PDF</span>
      </button>
    </div>
  );
}
