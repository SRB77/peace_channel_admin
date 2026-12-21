import { useId } from 'react';

function PeaceSealEmblem({ size = 46 }) {
  const uid = useId().replace(/:/g, '');
  const topArcId = `pc-top-arc-${uid}`;
  const bottomArcId = `pc-bottom-arc-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <defs>
        <path
          id={topArcId}
          d="M 18,60 A 42,42 0 1,1 102,60"
        />
        <path
          id={bottomArcId}
          d="M 102,60 A 42,42 0 1,1 18,60"
        />
      </defs>

      {/* Outer white/gold rim */}
      <circle cx="60" cy="60" r="57" fill="#0c3c78" stroke="#f0c44d" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="51" fill="#0b4ea2" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.65" />

      {/* Curved motto text */}
      <text
        fill="#ffffff"
        fontSize="7.4"
        fontWeight="700"
        fontFamily="Roboto, Arial, sans-serif"
        letterSpacing="0.8"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          BE A CHANNEL OF PEACE
        </textPath>
      </text>
      <text
        fill="#f7d560"
        fontSize="6.4"
        fontWeight="700"
        fontFamily="Roboto, Arial, sans-serif"
        letterSpacing="0.5"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          LOVE PEACE • MAKE PEACE • GIVE PEACE
        </textPath>
      </text>

      {/* Inner gold-bordered medallion */}
      <circle cx="60" cy="60" r="34" fill="#ffffff" stroke="#e5b93c" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="30.5" fill="#e8f3ff" />

      {/* Stylized peace rays */}
      <g stroke="#e5b93c" strokeWidth="1.2" strokeLinecap="round" opacity="0.8">
        <line x1="60" y1="33" x2="60" y2="38" />
        <line x1="46" y1="37" x2="49" y2="41" />
        <line x1="74" y1="37" x2="71" y2="41" />
        <line x1="37" y1="47" x2="42" y2="49" />
        <line x1="83" y1="47" x2="78" y2="49" />
      </g>

      {/* Dove silhouette */}
      <path
        d="M52 57C47 52 43 45 45 40C49 45 54 48 59 50C61 44 66 39 73 39C71 42 70 44 71 47C74 47 77 48 79 49C76 51 73 52 70 52C68 58 62 63 55 64C49 65 44 64 40 62C44 60 48 59 52 57Z"
        fill="#0b4ea2"
        stroke="#07356e"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Dove eye */}
      <circle cx="69" cy="46.5" r="1.1" fill="#ffffff" />

      {/* Olive sprig */}
      <path
        d="M78 49C82 48 84 46 86 44"
        stroke="#2f9e66"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <ellipse cx="82.5" cy="46" rx="2" ry="1" transform="rotate(-30 82.5 46)" fill="#2f9e66" />

      {/* Cupped peace hands at bottom */}
      <path
        d="M36 69C41 66 47 68 52 73C56 76 59 78 60 79C61 78 64 76 68 73C73 68 79 66 84 69C82 76 75 83 60 85C45 83 38 76 36 69Z"
        fill="#d9a42a"
        stroke="#a87914"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M42 72C47 72 52 75 60 80C68 75 73 72 78 72"
        stroke="#fff3c4"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function PeaceChannelLogo({ variant = 'sidebar' }) {
  const isBanner = variant === 'banner';

  if (isBanner) {
    return (
      <div
        className="pc-logo pc-logo--banner"
        style={{
          width: '224px',
          height: '70px',
          backgroundColor: '#0783de',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          padding: '0 16px',
          borderRadius: '4px',
          userSelect: 'none',
          flexShrink: 0,
        }}
        aria-label="Peace Channel"
      >
        <PeaceSealEmblem size={48} />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            lineHeight: 1.02,
            color: '#ffffff',
            fontFamily: "'Poppins', 'Roboto', sans-serif",
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            textAlign: 'left',
          }}
        >
          <span style={{ fontSize: '21px' }}>PEACE</span>
          <span style={{ fontSize: '18px', fontWeight: 600, letterSpacing: '0.05em' }}>
            CHANNEL
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="pc-logo pc-logo--sidebar"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '11px',
        backgroundColor: 'transparent',
        userSelect: 'none',
      }}
      aria-label="Peace Channel"
    >
      <PeaceSealEmblem size={44} />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          lineHeight: 1.05,
          color: '#ffffff',
          fontFamily: "'Poppins', 'Roboto', sans-serif",
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          textAlign: 'left',
        }}
      >
        <span style={{ fontSize: '19px' }}>PEACE</span>
        <span style={{ fontSize: '15px', fontWeight: 600, letterSpacing: '0.08em' }}>
          CHANNEL
        </span>
      </div>
    </div>
  );
}
