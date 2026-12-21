import { useEffect, useState } from 'react';
import { Eye, Search } from 'lucide-react';
import { toast } from 'react-toastify';
import ExportButtons from '../components/common/ExportButtons';
import Loader from '../components/common/Loader';
import { EVENT_TYPES } from '../constants/eventTypes';
import { fetchEvents } from '../services/eventsService';
import { exportToPDF, exportToXLSX } from '../utils/exportUtils';
import { formatOrdinalDate, getDefaultMonthRange } from '../utils/formatters';

const EXPORT_COLUMNS = [
  { header: 'Sl. No.', key: '__index' },
  { header: 'Event Name', key: 'eventName' },
  { header: 'Event Type', key: 'eventType' },
  { header: 'Description', key: 'description' },
  { header: 'Date', key: 'formattedDate' },
  { header: 'Venue', key: 'venue' },
];

export default function Events() {
  const defaultRange = getDefaultMonthRange();
  const [fromDate, setFromDate] = useState(defaultRange.from);
  const [toDate, setToDate] = useState(defaultRange.to);
  const [eventType, setEventType] = useState('');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadEvents(filters) {
    setLoading(true);
    try {
      const data = await fetchEvents(filters);
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(err?.message || 'Failed to load events.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await fetchEvents({
          fromDate: defaultRange.from,
          toDate: defaultRange.to,
          eventType: '',
        });
        if (active) setEvents(Array.isArray(data) ? data : []);
      } catch (err) {
        if (active) toast.error(err?.message || 'Failed to load events.');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [defaultRange.from, defaultRange.to]);

  function handleFilterSubmit(e) {
    e.preventDefault();
    if (fromDate && toDate && fromDate > toDate) {
      toast.error('From date cannot be after To date.');
      return;
    }
    loadEvents({ fromDate, toDate, eventType });
  }

  function getExportRows() {
    return events.map((ev) => ({
      eventName: ev.eventName || ev.name || '',
      eventType: ev.eventType || ev.type || '',
      description: ev.description || '',
      formattedDate: formatOrdinalDate(ev.date || ev.createdAt),
      venue: ev.venue || '',
    }));
  }

  function handleExportXLSX() {
    if (events.length === 0) {
      toast.info('No events to export.');
      return;
    }
    exportToXLSX(getExportRows(), EXPORT_COLUMNS, 'peace-channel-events');
    toast.success('Downloaded XLSX report.');
  }

  function handleExportPDF() {
    if (events.length === 0) {
      toast.info('No events to export.');
      return;
    }
    exportToPDF(
      getExportRows(),
      EXPORT_COLUMNS,
      'Peace Channel — Events Summary',
      'peace-channel-events'
    );
    toast.success('Downloaded PDF report.');
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Events</h1>
        <ExportButtons
          onExportXLSX={handleExportXLSX}
          onExportPDF={handleExportPDF}
          disabled={loading || events.length === 0}
        />
      </div>

      <div className="card">
        <form
          onSubmit={handleFilterSubmit}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            gap: '12px',
            marginBottom: '20px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '170px', flex: '1 1 170px' }}>
            <label htmlFor="events-from" className="form-label">
              From:
            </label>
            <input
              id="events-from"
              type="date"
              className="form-input"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '170px', flex: '1 1 170px' }}>
            <label htmlFor="events-to" className="form-label">
              To:
            </label>
            <input
              id="events-to"
              type="date"
              className="form-input"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '200px', flex: '1.3 1 200px' }}>
            <label htmlFor="events-type" className="form-label">
              Event Type:
            </label>
            <select
              id="events-type"
              className="form-input"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
            >
              <option value="">All Events</option>
              {EVENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="btn-primary"
            aria-label="Filter events"
            title="Search"
            style={{
              height: '42px',
              width: '48px',
              padding: 0,
              backgroundColor: '#1a2a36',
              flexShrink: 0,
            }}
          >
            <Search size={18} />
          </button>
        </form>

        <div className="table-banner-row">EVENTS SUMMARY</div>

        {loading ? (
          <div
            style={{
              border: '1px solid var(--border-default)',
              borderTop: 'none',
              borderRadius: '0 0 6px 6px',
            }}
          >
            <Loader text="Loading events..." />
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Sl. No.</th>
                  <th>Photo</th>
                  <th>Event Name</th>
                  <th>Event Type</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Venue</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {events.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="table-empty">
                      No events found for the selected filters.
                    </td>
                  </tr>
                ) : (
                  events.map((ev, index) => (
                    <tr key={ev.id}>
                      <td>{index + 1}</td>
                      <td>
                        {ev.photoUrl ? (
                          <img
                            src={ev.photoUrl}
                            alt={ev.eventName || 'Event'}
                            style={{
                              width: '44px',
                              height: '44px',
                              objectFit: 'cover',
                              borderRadius: '6px',
                              border: '1px solid var(--border-default)',
                              display: 'block',
                            }}
                          />
                        ) : (
                          <div
                            style={{
                              width: '44px',
                              height: '44px',
                              borderRadius: '6px',
                              backgroundColor: '#f3f4f6',
                              border: '1px solid var(--border-default)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'var(--text-muted)',
                              fontSize: '11px',
                            }}
                          >
                            N/A
                          </div>
                        )}
                      </td>
                      <td>{ev.eventName || ev.name || '—'}</td>
                      <td>{ev.eventType || ev.type || '—'}</td>
                      <td style={{ maxWidth: '280px' }}>{ev.description || '—'}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        {formatOrdinalDate(ev.date || ev.createdAt)}
                      </td>
                      <td>{ev.venue || '—'}</td>
                      <td>
                        {ev.photoUrl ? (
                          <a
                            href={ev.photoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-circle-btn"
                            title="View photo"
                            aria-label="View event photo"
                          >
                            <Eye size={16} />
                          </a>
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>—</span>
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
