import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import ConfirmModal from '../components/common/ConfirmModal';
import ExportButtons from '../components/common/ExportButtons';
import Loader from '../components/common/Loader';
import { deleteResearch, fetchResearches } from '../services/researchesService';
import { exportToPDF, exportToXLSX } from '../utils/exportUtils';

const EXPORT_COLUMNS = [
  { header: 'Sl No.', key: 'slNo' },
  { header: 'Research Title', key: 'researchTitle' },
  { header: 'Book Name', key: 'bookName' },
  { header: "Author's Name", key: 'authorName' },
  { header: 'Published By', key: 'publishedBy' },
  { header: 'Year of Publication', key: 'yearOfPublication' },
  { header: 'Submitted By', key: 'submittedBy' },
];

export default function Researches() {
  const [researches, setResearches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    fetchResearches()
      .then((data) => {
        if (!active) return;
        setResearches(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        if (!active) return;
        toast.error(error?.message || 'Failed to load researches.');
        setResearches([]);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const buildExportRows = () =>
    researches.map((item, index) => ({
      slNo: index + 1,
      researchTitle: item.researchTitle || '',
      bookName: item.bookName || '',
      authorName: item.authorName || '',
      publishedBy: item.publishedBy || '',
      yearOfPublication: item.yearOfPublication || '',
      submittedBy: item.submittedBy || '',
    }));

  const handleExportXLSX = () => {
    if (researches.length === 0) return;
    try {
      exportToXLSX(buildExportRows(), EXPORT_COLUMNS, 'researches');
      toast.success('Researches exported as XLSX.');
    } catch (error) {
      toast.error(error?.message || 'Failed to export XLSX.');
    }
  };

  const handleExportPDF = () => {
    if (researches.length === 0) return;
    try {
      exportToPDF(buildExportRows(), EXPORT_COLUMNS, 'Researches', 'researches');
      toast.success('Researches exported as PDF.');
    } catch (error) {
      toast.error(error?.message || 'Failed to export PDF.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteResearch(deleteTarget.id);
      setResearches((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      toast.success('Research deleted successfully.');
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error?.message || 'Failed to delete research.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Researches</h1>
        <ExportButtons
          onExportXLSX={handleExportXLSX}
          onExportPDF={handleExportPDF}
          disabled={loading || researches.length === 0}
        />
      </div>

      <div className="card">
        {loading ? (
          <div style={{ padding: '40px 16px' }}>
            <Loader text="Loading researches..." />
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: '70px' }}>Sl No.</th>
                  <th>Research Title</th>
                  <th>Book Name</th>
                  <th>Author&apos;s Name</th>
                  <th>Published By</th>
                  <th>Year of Publication</th>
                  <th>Submitted By</th>
                  <th style={{ width: '90px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {researches.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="table-empty">
                      No researches found.
                    </td>
                  </tr>
                ) : (
                  researches.map((item, index) => (
                    <tr key={item.id || index}>
                      <td>{index + 1}</td>
                      <td>{item.researchTitle || '-'}</td>
                      <td>{item.bookName || '-'}</td>
                      <td>{item.authorName || '-'}</td>
                      <td>{item.publishedBy || '-'}</td>
                      <td>{item.yearOfPublication || '-'}</td>
                      <td>{item.submittedBy || '-'}</td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          type="button"
                          className="icon-circle-btn"
                          onClick={() => setDeleteTarget(item)}
                          title="Delete research"
                          aria-label={`Delete ${item.researchTitle || 'research'}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Research"
        message={
          deleteTarget?.researchTitle
            ? `Are you sure you want to delete "${deleteTarget.researchTitle}"? This action cannot be undone.`
            : 'Are you sure you want to delete this research? This action cannot be undone.'
        }
        confirmText="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!deleting) setDeleteTarget(null);
        }}
        loading={deleting}
      />
    </div>
  );
}
