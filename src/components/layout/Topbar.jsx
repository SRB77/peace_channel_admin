import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Menu, Share2, Home, LogOut } from 'lucide-react';
import { getInitials } from '../../utils/formatters';

export default function Topbar({ adminProfile, onLogout, onToggleSidebar }) {
  const navigate = useNavigate();

  const fullName = adminProfile?.name || adminProfile?.email || 'Admin';
  const firstName = fullName.split(/[\s@]/)[0] || 'Admin';
  const role = adminProfile?.role || 'Super Admin';
  const photoUrl = adminProfile?.photoUrl || '';
  const initials = getInitials(fullName);

  const handleShare = async () => {
    const shareUrl = window.location.origin;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const input = document.createElement('input');
        input.value = shareUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      toast.success('Portal link copied to clipboard');
    } catch {
      toast.error('Failed to copy portal link');
    }
  };

  return (
    <header className="admin-topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
        <button
          type="button"
          className="mobile-menu-btn icon-circle-btn"
          onClick={onToggleSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>

        {photoUrl ? (
          <img
            src={photoUrl}
            alt={fullName}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '1px solid #e5e7eb',
              flexShrink: 0,
            }}
          />
        ) : (
          <div
            aria-hidden="true"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: '#1a2a36',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '0.03em',
              flexShrink: 0,
            }}
          >
            {initials}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <span
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: '#2b3a4a',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            Hi, {firstName}
          </span>
          <span
            style={{
              fontSize: '12.5px',
              color: '#6b7280',
              lineHeight: 1.25,
            }}
          >
            {role}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
        <button
          type="button"
          className="icon-circle-btn"
          onClick={handleShare}
          title="Share portal link"
          aria-label="Share portal link"
        >
          <Share2 size={16} />
        </button>
        <button
          type="button"
          className="icon-circle-btn"
          onClick={() => navigate('/home')}
          title="Go to Home"
          aria-label="Go to Home"
        >
          <Home size={16} />
        </button>
        <button
          type="button"
          className="icon-circle-btn"
          onClick={onLogout}
          title="Logout"
          aria-label="Logout"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
