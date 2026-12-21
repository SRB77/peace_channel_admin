import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import ConfirmModal from '../components/common/ConfirmModal';
import ExportButtons from '../components/common/ExportButtons';
import Loader from '../components/common/Loader';
import {
  deleteSuccessStory,
  fetchSuccessStories,
} from '../services/successStoriesService';
import { exportToPDF, exportToXLSX } from '../utils/exportUtils';

const EXPORT_COLUMNS = [
  { header: 'Sl No.', key: 'slNo' },
  { header: 'Title', key: 'title' },
  { header: 'Introduction', key: 'introduction' },
  { header: 'Background Story', key: 'backgroundStory' },
  { header: 'Intervention', key: 'intervention' },
  { header: 'Transformation', key: 'transformation' },
  { header: 'Conclusion', key: 'conclusion' },
];

export default function SuccessStories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    fetchSuccessStories()
      .then((data) => {
        if (!active) return;
        setStories(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        if (!active) return;
        toast.error(error?.message || 'Failed to load success stories.');
        setStories([]);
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
    stories.map((story, index) => ({
      slNo: index + 1,
      title: story.title || '',
      introduction: story.introduction || '',
      backgroundStory: story.backgroundStory || '',
      intervention: story.intervention || '',
      transformation: story.transformation || '',
      conclusion: story.conclusion || '',
    }));

  const handleExportXLSX = () => {
    if (stories.length === 0) return;
    try {
      exportToXLSX(buildExportRows(), EXPORT_COLUMNS, 'success-stories');
      toast.success('Success stories exported as XLSX.');
    } catch (error) {
      toast.error(error?.message || 'Failed to export XLSX.');
    }
  };

  const handleExportPDF = () => {
    if (stories.length === 0) return;
    try {
      exportToPDF(
        buildExportRows(),
        EXPORT_COLUMNS,
        'Success Stories',
        'success-stories'
      );
      toast.success('Success stories exported as PDF.');
    } catch (error) {
      toast.error(error?.message || 'Failed to export PDF.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteSuccessStory(deleteTarget.id);
      setStories((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      toast.success('Success story deleted successfully.');
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error?.message || 'Failed to delete success story.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Success Stories</h1>
        <ExportButtons
          onExportXLSX={handleExportXLSX}
          onExportPDF={handleExportPDF}
          disabled={loading || stories.length === 0}
        />
      </div>

      <div className="card">
        {loading ? (
          <div style={{ padding: '40px 16px' }}>
            <Loader text="Loading success stories..." />
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: '70px' }}>Sl No.</th>
                  <th>Title</th>
                  <th>Introduction</th>
                  <th>Background Story</th>
                  <th>Intervention</th>
                  <th>Transformation</th>
                  <th>Conclusion</th>
                  <th style={{ width: '90px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {stories.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="table-empty">
                      No success stories found.
                    </td>
                  </tr>
                ) : (
                  stories.map((story, index) => (
                    <tr key={story.id || index}>
                      <td>{index + 1}</td>
                      <td>{story.title || '-'}</td>
                      <td>{story.introduction || '-'}</td>
                      <td>{story.backgroundStory || '-'}</td>
                      <td>{story.intervention || '-'}</td>
                      <td>{story.transformation || '-'}</td>
                      <td>{story.conclusion || '-'}</td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          type="button"
                          className="icon-circle-btn"
                          onClick={() => setDeleteTarget(story)}
                          title="Delete success story"
                          aria-label={`Delete ${story.title || 'success story'}`}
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
        title="Delete Success Story"
        message={
          deleteTarget?.title
            ? `Are you sure you want to delete "${deleteTarget.title}"? This action cannot be undone.`
            : 'Are you sure you want to delete this success story? This action cannot be undone.'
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
