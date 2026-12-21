import { useEffect, useMemo, useState } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { ThumbsUp, UserCheck, Users } from 'lucide-react';
import { toast } from 'react-toastify';
import StatCard from '../components/common/StatCard';
import Loader from '../components/common/Loader';
import { EVENT_TYPES } from '../constants/eventTypes';
import { fetchUsers } from '../services/usersService';
import { fetchHelpdesk } from '../services/helpdeskService';
import { fetchEvents } from '../services/eventsService';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function Home() {
  const [users, setUsers] = useState([]);
  const [helpdesk, setHelpdesk] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      try {
        const [usersData, helpdeskData, eventsData] = await Promise.all([
          fetchUsers(),
          fetchHelpdesk(),
          fetchEvents(),
        ]);
        if (!active) return;
        setUsers(Array.isArray(usersData) ? usersData : []);
        setHelpdesk(Array.isArray(helpdeskData) ? helpdeskData : []);
        setEvents(Array.isArray(eventsData) ? eventsData : []);
      } catch (err) {
        if (active) {
          toast.error(err?.message || 'Failed to load dashboard data.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    const totalUsers = users.length;
    const activeUsers = users.filter(
      (u) => String(u.status || '').toLowerCase() === 'active'
    ).length;
    const helpdeskCount = helpdesk.length;

    let femaleCount = 0;
    let maleCount = 0;
    users.forEach((u) => {
      const gender = String(u.gender || '').trim().toLowerCase();
      if (gender === 'female') femaleCount += 1;
      else if (gender === 'male') maleCount += 1;
    });

    const eventCountsMap = EVENT_TYPES.reduce((acc, type) => {
      acc[type] = 0;
      return acc;
    }, {});

    events.forEach((ev) => {
      const type = ev.eventType || ev.type || '';
      if (Object.prototype.hasOwnProperty.call(eventCountsMap, type)) {
        eventCountsMap[type] += 1;
      }
    });

    const eventCounts = EVENT_TYPES.map((type) => eventCountsMap[type]);
    const maxEventCount = Math.max(0, ...eventCounts);

    return {
      totalUsers,
      activeUsers,
      helpdeskCount,
      femaleCount,
      maleCount,
      eventCounts,
      maxEventCount,
    };
  }, [users, helpdesk, events]);

  const hasGenderData = stats.femaleCount + stats.maleCount > 0;

  const doughnutData = {
    labels: ['Female', 'Male'],
    datasets: [
      {
        data: hasGenderData ? [stats.femaleCount, stats.maleCount] : [1],
        backgroundColor: hasGenderData ? ['#ec008c', '#0066b3'] : ['#e5e7eb'],
        borderColor: '#ffffff',
        borderWidth: 3,
        hoverOffset: hasGenderData ? 6 : 0,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '55%',
    plugins: {
      legend: {
        display: hasGenderData,
        position: 'top',
        labels: {
          usePointStyle: true,
          boxWidth: 10,
          font: { size: 12, family: 'Roboto, sans-serif' },
          color: '#252525',
        },
      },
      tooltip: {
        enabled: hasGenderData,
      },
    },
  };

  const barMax =
    stats.maxEventCount > 25 ? Math.ceil(stats.maxEventCount / 5) * 5 : 25;

  const barData = {
    labels: EVENT_TYPES,
    datasets: [
      {
        label: 'Number of Events Type-Wise',
        data: stats.eventCounts,
        backgroundColor: 'rgba(54, 162, 235, 0.38)',
        borderColor: '#0066b3',
        borderWidth: 1.5,
        borderRadius: 2,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          font: { size: 12.5, family: 'Roboto, sans-serif' },
          color: '#252525',
          boxWidth: 36,
          boxHeight: 12,
        },
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        min: 0,
        max: barMax,
        ticks: {
          stepSize: 5,
          precision: 0,
          color: '#6b7280',
          font: { size: 12, family: 'Roboto, sans-serif' },
        },
        grid: {
          color: '#e5e7eb',
        },
      },
      x: {
        ticks: {
          maxRotation: 40,
          minRotation: 30,
          autoSkip: false,
          color: '#4b5563',
          font: { size: 11.5, family: 'Roboto, sans-serif' },
        },
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      {loading ? (
        <Loader text="Loading dashboard..." />
      ) : (
        <>
          <div className="stats-grid">
            <StatCard
              title="Total Users"
              value={stats.totalUsers}
              icon={<Users size={48} strokeWidth={1.25} />}
            />
            <StatCard
              title="Active Users"
              value={stats.activeUsers}
              icon={<UserCheck size={48} strokeWidth={1.25} />}
            />
            <StatCard
              title="Helpdesk"
              value={stats.helpdeskCount}
              icon={<ThumbsUp size={48} strokeWidth={1.25} />}
            />
          </div>

          <h2 className="section-title">Recent Stats</h2>

          <div className="charts-grid">
            <div
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                minHeight: '340px',
              }}
            >
              <div style={{ width: '100%', height: '240px', position: 'relative' }}>
                <Doughnut data={doughnutData} options={doughnutOptions} />
              </div>

              <div style={{ textAlign: 'center', marginTop: '12px' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: 'var(--color-heading)',
                  }}
                >
                  Gender-wise
                </div>
                {!hasGenderData && (
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      marginTop: '4px',
                    }}
                  >
                    No gender data yet
                  </div>
                )}
              </div>
            </div>

            <div
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '340px',
              }}
            >
              <div style={{ width: '100%', height: '285px', position: 'relative' }}>
                <Bar data={barData} options={barOptions} />
              </div>
              {stats.maxEventCount === 0 && (
                <div
                  style={{
                    textAlign: 'center',
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    marginTop: '6px',
                  }}
                >
                  No events recorded yet
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
