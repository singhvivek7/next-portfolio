'use client';

export function SceneFallback() {
  return (
    <div
      className="hero-fallback-visual"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.32,
      }}
    >
      <svg
        className="fallback-svg"
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="300"
          cy="300"
          r="260"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 8"
          strokeOpacity="0.25"
        />
        <circle
          cx="300"
          cy="300"
          r="210"
          stroke="#FF6A00"
          strokeWidth="1.5"
          strokeDasharray="2 12"
          strokeOpacity="0.4"
        />
        <circle
          cx="300"
          cy="300"
          r="150"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.2"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="250"
          ry="110"
          transform="rotate(-25 300 300)"
          stroke="#777777"
          strokeWidth="1.2"
          strokeOpacity="0.3"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="250"
          ry="110"
          transform="rotate(40 300 300)"
          stroke="#FF6A00"
          strokeWidth="1.2"
          strokeOpacity="0.4"
        />
        <polygon
          points="300,160 410,240 410,360 300,440 190,360 190,240"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.35"
          fill="none"
        />
        <polygon
          points="300,210 370,260 370,340 300,390 230,340 230,260"
          stroke="#FF6A00"
          strokeWidth="1.5"
          strokeOpacity="0.5"
          fill="none"
        />
        <circle cx="300" cy="300" r="4" fill="#FF6A00" />
      </svg>
      <style jsx>{`
        .fallback-svg {
          width: min(520px, 85vw);
          height: min(520px, 85vw);
          animation: fallbackSpin 45s linear infinite;
        }

        @keyframes fallbackSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 768px) {
          .hero-fallback-visual {
            opacity: 0.22 !important;
          }

          .fallback-svg {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

export default SceneFallback;

