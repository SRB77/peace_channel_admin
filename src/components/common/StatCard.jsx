import { isValidElement } from 'react';

export default function StatCard({ title, value, icon }) {
  const renderIcon = () => {
    if (!icon) return null;
    if (isValidElement(icon)) return icon;
    const IconComponent = icon;
    return <IconComponent size={56} strokeWidth={1.35} />;
  };

  return (
    <div
      className="stat-card"
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: '10px',
        padding: '22px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
        minHeight: '112px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: 0 }}>
        <span
          style={{
            fontSize: '15px',
            fontWeight: 500,
            color: '#6b7280',
            lineHeight: 1.3,
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontSize: '30px',
            fontWeight: 700,
            color: '#2b3a4a',
            lineHeight: 1.15,
            fontFamily: "'Poppins', 'Roboto', sans-serif",
          }}
        >
          {value}
        </span>
      </div>

      {icon && (
        <div
          aria-hidden="true"
          style={{
            color: '#d8dee6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {renderIcon()}
        </div>
      )}
    </div>
  );
}
