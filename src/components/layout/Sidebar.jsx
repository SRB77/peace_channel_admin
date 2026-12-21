import { NavLink } from 'react-router-dom';
import {
  Home,
  User,
  Pencil,
  CalendarCheck,
  MessageSquareQuote,
  SquareCheck,
  GraduationCap,
  CircleHelp,
  LogOut,
  X,
} from 'lucide-react';
import PeaceChannelLogo from '../common/PeaceChannelLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/home', Icon: Home },
  { label: 'Users', to: '/users', Icon: User },
  { label: 'Circulars', to: '/circulars', Icon: Pencil },
  { label: 'Events', to: '/events', Icon: CalendarCheck },
  { label: 'Success Stories', to: '/success-stories', Icon: MessageSquareQuote },
  { label: 'Researches', to: '/researches', Icon: SquareCheck },
  { label: 'Internships', to: '/internships', Icon: GraduationCap },
  { label: 'Helpdesk', to: '/helpdesk', Icon: CircleHelp },
];

export default function Sidebar({ isOpen = false, onClose, onLogout }) {
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`} aria-label="Sidebar navigation">
        {/* Top brand logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '18px 18px 16px',
            borderBottom: '1px solid #222222',
          }}
        >
          <PeaceChannelLogo variant="sidebar" />
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={onClose}
            aria-label="Close sidebar"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              padding: '4px',
              cursor: 'pointer',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation links */}
        <nav
          style={{
            flex: 1,
            padding: '16px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            overflowY: 'auto',
          }}
        >
          {NAV_ITEMS.map(({ label, to, Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '11px 14px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: isActive ? 500 : 400,
                color: isActive ? '#ffffff' : '#d1d5db',
                background: isActive ? 'linear-gradient(90deg, #1a1a1a, #3a3a3a)' : 'transparent',
                transition: 'background 0.15s ease, color 0.15s ease',
              })}
            >
              <Icon size={18} strokeWidth={1.85} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom logout */}
        <div
          style={{
            padding: '14px 12px 18px',
            borderTop: '1px solid #222222',
          }}
        >
          <button
            type="button"
            onClick={() => {
              onClose?.();
              onLogout?.();
            }}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '11px 14px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: 'transparent',
              color: '#d1d5db',
              fontSize: '14px',
              fontWeight: 400,
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'background-color 0.15s ease, color 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1f1f1f';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#d1d5db';
            }}
          >
            <LogOut size={18} strokeWidth={1.85} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
