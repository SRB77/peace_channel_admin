export default function Loader({ fullScreen = false, text = 'Loading...' }) {
  const wrapperStyle = fullScreen
    ? {
        position: 'fixed',
        inset: 0,
        backgroundColor: '#f4f5f8',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        zIndex: 1200,
      }
    : {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        padding: '40px 16px',
        width: '100%',
      };

  return (
    <div style={wrapperStyle} role="status" aria-live="polite">
      <div
        style={{
          width: fullScreen ? '42px' : '34px',
          height: fullScreen ? '42px' : '34px',
          borderRadius: '50%',
          border: '3px solid #e5e7eb',
          borderTopColor: '#0783de',
          animation: 'pc-spin 0.75s linear infinite',
        }}
      />
      {text && (
        <span
          style={{
            fontSize: '14px',
            fontWeight: 500,
            color: '#6b7280',
          }}
        >
          {text}
        </span>
      )}
      <style>{`@keyframes pc-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
