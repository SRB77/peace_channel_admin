import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import ConfirmModal from '../components/common/ConfirmModal';
import ExportButtons from '../components/common/ExportButtons';
import Loader from '../components/common/Loader';
import {
  deleteInternship,
  fetchInternships,
} from '../services/internshipsService';
import { exportToPDF, exportToXLSX } from '../utils/exportUtils';

const EXPORT_COLUMNS = [
  { header: 'Sl No.', key: 'slNo' },
  { header: 'Full Name', key: 'fullName' },
  { header: 'Phone', key: 'phone' },
  { header: 'Education', key: 'education' },
  { header: 'Area of Interest', key: 'areaOfInterest' },
  { header: 'Competency', key: 'competency' },
  { header: 'Duration (in days)', key: 'durationDays' },
  { header: 'Address', key: 'address' },
];

export default function Internships() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    fetchInternships()
      .then((data) => {
        if (!active) return;
        setInternships(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        if (!active) return;
        toast.error(error?.message || 'Failed to load internships.');
        setInternships([]);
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
    internships.map((item, index) => ({
      slNo: index + 1,
      fullName: item.fullName || '',
      phone: item.phone || '',
      education: item.education || '',
      areaOfInterest: item.areaOfInterest || '',
      competency: item.competency || '',
      durationDays: item.durationDays ?? '',
      address: item.address || '',
    }));

  const handleExportXLSX = () => {
    if (internships.length === 0) return;
    try {
      exportToXLSX(buildExportRows(), EXPORT_COLUMNS, 'internships-volunteer');
      toast.success('Internships exported as XLSX.');
    } catch (error) {
      toast.error(error?.message || 'Failed to export XLSX.');
    }
  };

  const handleExportPDF = () => {
    if (internships.length === 0) return;
    try {
      exportToPDF(
        buildExportRows(),
        EXPORT_COLUMNS,
        'Internships & Volunteer',
        'internships-volunteer'
      );
      toast.success('Internships exported as PDF.');
    } catch (error) {
      toast.error(error?.message || 'Failed to export PDF.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteInternship(deleteTarget.id);
      setInternships((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      toast.success('Internship record deleted successfully.');
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error?.message || 'Failed to delete internship record.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Internships &amp; Volunteer</h1>
        <ExportButtons
          onExportXLSX={handleExportXLSX}
          onExportPDF={handleExportPDF}
          disabled={loading || internships.length === 0}
        />
      </div>

      <div className="card">
        {loading ? (
          <div style={{ padding: '40px 16px' }}>
            <Loader text="Loading internships..." />
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: '70px' }}>Sl No.</th>
                  <th>Full Name</th>
                  <th>Phone</th>
                  <th>Education</th>
                  <th>Area of Interest</th>
                  <th>Competency</th>
                  <th>Duration (in days)</th>
                  <th>Address</th>
                  <th style={{ width: '90px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {internships.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="table-empty">
                      No internship or volunteer applications found.
                    </td>
                  </tr>
                ) : (
                  internships.map((item, index) => (
                    <tr key={item.id || index}>
                      <td>{index + 1}</td>
                      <td>{item.fullName || '-'}</td>
                      <td>{item.phone || '-'}</td>
                      <td>{item.education || '-'}</td>
                      <td>{item.areaOfInterest || '-'}</td>
                      <td>{item.competency || '-'}</td>
                      <td>
                        {item.durationDays !== undefined &&
                        item.durationDays !== null &&
                        item.durationDays !== ''
                          ? item.durationDays
                          : '-'}
                      </td>
                      <td>{item.address || '-'}</td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          type="button"
                          className="icon-circle-btn"
                          onClick={() => setDeleteTarget(item)}
                          title="Delete application"
                          aria-label={`Delete ${item.fullName || 'application'}`}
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
        title="Delete Internship Record"
        message={
          deleteTarget?.fullName
            ? `Are you sure you want to delete the application from "${deleteTarget.fullName}"? This action cannot be undone.`
            : 'Are you sure you want to delete this internship record? This action cannot be undone.'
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
