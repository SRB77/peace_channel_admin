import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import ConfirmModal from '../components/common/ConfirmModal';
import Loader from '../components/common/Loader';
import {
  deleteHelpdeskItem,
  fetchHelpdesk,
} from '../services/helpdeskService';
import { formatOrdinalDate } from '../utils/formatters';

export default function Helpdesk() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    fetchHelpdesk()
      .then((data) => {
        if (!active) return;
        setItems(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        if (!active) return;
        toast.error(error?.message || 'Failed to load helpdesk messages.');
        setItems([]);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteHelpdeskItem(deleteTarget.id);
      setItems((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      toast.success('Helpdesk message deleted successfully.');
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error?.message || 'Failed to delete helpdesk message.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <h1 className="page-title">Helpdesk</h1>

      <div className="card">
        {loading ? (
          <div style={{ padding: '40px 16px' }}>
            <Loader text="Loading helpdesk messages..." />
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: '70px' }}>Sl No.</th>
                  <th>Full Name</th>
                  <th>Message</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Date</th>
                  <th style={{ width: '90px', textAlign: 'center' }}>Delete</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="table-empty">
                      No helpdesk messages found.
                    </td>
                  </tr>
                ) : (
                  items.map((item, index) => (
                    <tr key={item.id || index}>
                      <td>{index + 1}</td>
                      <td>{item.fullName || '-'}</td>
                      <td>{item.message || '-'}</td>
                      <td>{item.email || '-'}</td>
                      <td>{item.phone || '-'}</td>
                      <td>
                        {item.createdAt ? formatOrdinalDate(item.createdAt) : '-'}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          type="button"
                          className="icon-circle-btn"
                          onClick={() => setDeleteTarget(item)}
                          title="Delete message"
                          aria-label={`Delete message from ${item.fullName || 'user'}`}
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
        title="Delete Helpdesk Message"
        message={
          deleteTarget?.fullName
            ? `Are you sure you want to delete the message from "${deleteTarget.fullName}"? This action cannot be undone.`
            : 'Are you sure you want to delete this helpdesk message? This action cannot be undone.'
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
