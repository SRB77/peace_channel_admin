export default function WaveBackground({ className = '' }) {
  const waves = Array.from({ length: 22 }, (_, i) => {
    const baseY = 40 + i * 28;
    const amp1 = 55 + (i % 5) * 14;
    const amp2 = 45 + ((i + 2) % 4) * 18;
    const drift = (i - 10) * 6;
    const d = `M -60 ${baseY} C 110 ${baseY - amp1}, 220 ${baseY + amp2}, 380 ${baseY - amp1 * 0.45 + drift * 0.3} S 640 ${baseY + amp1 * 0.6}, 820 ${baseY - amp2 * 0.5 + drift * 0.2}`;
    const opacity = (0.14 + (i % 6) * 0.045).toFixed(2);
    return { key: i, d, opacity };
  });

  const secondaryWaves = Array.from({ length: 14 }, (_, i) => {
    const baseX = -40 + i * 58;
    const d = `M ${baseX} -40 C ${baseX + 90} 180, ${baseX - 80} 360, ${baseX + 110} 540 S ${baseX - 40} 780, ${baseX + 95} 920`;
    const opacity = (0.09 + (i % 5) * 0.035).toFixed(2);
    return { key: i, d, opacity };
  });

  return (
    <div
      className={`wave-bg-panel ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '320px',
        backgroundColor: '#33415c',
        borderRadius: '20px',
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 720 820"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      >
        <defs>
          <linearGradient id="pc-wave-fade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c8dbff" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#c8dbff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#c8dbff" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="pc-panel-glow" cx="75%" cy="20%" r="70%">
            <stop offset="0%" stopColor="#4a5e82" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#33415c" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="720" height="820" fill="#33415c" />
        <rect width="720" height="820" fill="url(#pc-panel-glow)" />

        <g>
          {waves.map((wave) => (
            <path
              key={wave.key}
              d={wave.d}
              stroke="url(#pc-wave-fade)"
              strokeOpacity={wave.opacity}
              strokeWidth="1.25"
              fill="none"
            />
          ))}
        </g>

        <g>
          {secondaryWaves.map((wave) => (
            <path
              key={wave.key}
              d={wave.d}
              stroke="#c8dbff"
              strokeOpacity={wave.opacity}
              strokeWidth="0.95"
              fill="none"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
