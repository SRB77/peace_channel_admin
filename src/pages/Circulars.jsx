import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Upload } from 'lucide-react';
import { toast } from 'react-toastify';
import Loader from '../components/common/Loader';
import { addCircular, fetchCirculars } from '../services/circularsService';
import { formatOrdinalDate } from '../utils/formatters';
import { isValidCircularFile } from '../utils/validators';

export default function Circulars() {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [circulars, setCirculars] = useState([]);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef(null);

  async function loadCirculars() {
    setLoading(true);
    try {
      const data = await fetchCirculars();
      setCirculars(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(err?.message || 'Failed to load circulars.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await fetchCirculars();
        if (active) setCirculars(Array.isArray(data) ? data : []);
      } catch (err) {
        if (active) toast.error(err?.message || 'Failed to load circulars.');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  function handleFileChange(e) {
    const selected = e.target.files?.[0] || null;
    if (!selected) {
      setFile(null);
      setFileError('');
      return;
    }

    if (!isValidCircularFile(selected)) {
      setFile(null);
      setFileError('Only image or PDF files are allowed.');
      toast.error('Invalid file type. Only image or PDF files are allowed.');
      e.target.value = '';
      return;
    }

    setFile(selected);
    setFileError('');
  }

  const isFormValid = title.trim().length > 0 && file !== null && isValidCircularFile(file);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isFormValid) return;

    setSubmitting(true);
    try {
      await addCircular({ title: title.trim(), file });
      toast.success('Circular added successfully.');
      setTitle('');
      setFile(null);
      setFileError('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      await loadCirculars();
    } catch (err) {
      toast.error(err?.message || 'Failed to upload circular.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h1 className="page-title">Add Circulars</h1>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="circular-title" className="form-label">
              Circular Title
            </label>
            <input
              id="circular-title"
              type="text"
              className="form-input"
              placeholder="Enter Circular Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="circular-file" className="form-label">
              Circular File
            </label>
            <label
              htmlFor="circular-file"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '48px',
                padding: '10px 14px',
                border: '1px dashed var(--border-input)',
                borderRadius: '6px',
                backgroundColor: '#fafbfc',
                color: file ? 'var(--text-primary)' : 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '14px',
                transition: 'border-color 0.15s ease',
              }}
            >
              <Upload size={18} style={{ color: 'var(--color-heading)', flexShrink: 0 }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {file ? file.name : 'Select File (Only Image/PDF allowed)'}
              </span>
            </label>
            <input
              ref={fileInputRef}
              id="circular-file"
              type="file"
              accept="image/*,application/pdf"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            {fileError && <p className="validateErrorTxt">{fileError}</p>}
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={!isFormValid || submitting}
            style={{
              width: '100%',
              height: '46px',
              backgroundColor:
                isFormValid && !submitting ? '#1a2a36' : '#a6a6a6',
            }}
          >
            {submitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>

      <h2 className="section-title">View Circulars</h2>

      <div className="card">
        {loading ? (
          <Loader text="Loading circulars..." />
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Sl No.</th>
                  <th>Title</th>
                  <th>Date</th>
                  <th>Files</th>
                </tr>
              </thead>
              <tbody>
                {circulars.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="table-empty">
                      No circulars found.
                    </td>
                  </tr>
                ) : (
                  circulars.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.title || '—'}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        {formatOrdinalDate(item.createdAt || item.date)}
                      </td>
                      <td>
                        {item.fileUrl ? (
                          <a
                            href={item.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              color: 'var(--color-brand-blue)',
                              fontWeight: 500,
                            }}
                          >
                            <span>{item.fileName || 'View File'}</span>
                            <ExternalLink size={14} />
                          </a>
                        ) : (
                          '—'
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
