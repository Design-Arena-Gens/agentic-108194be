'use client';

export default function Home() {
  return (
    <div className="container">
      <div className="logo-wrapper">
        <svg className="logo" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
          {/* Cyberpunk grid background */}
          <defs>
            <linearGradient id="cyberGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#00f0ff', stopOpacity: 0.8}} />
              <stop offset="50%" style={{stopColor: '#ff00ff', stopOpacity: 0.8}} />
              <stop offset="100%" style={{stopColor: '#ff0080', stopOpacity: 0.8}} />
            </linearGradient>

            <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor: '#00f0ff'}} />
              <stop offset="50%" style={{stopColor: '#ff00ff'}} />
              <stop offset="100%" style={{stopColor: '#ff0080'}} />
            </linearGradient>

            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            <filter id="textGlow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Camera lens circle - photography element */}
          <circle cx="100" cy="100" r="45" fill="none" stroke="url(#cyberGradient)" strokeWidth="3" filter="url(#glow)" className="pulse-ring"/>
          <circle cx="100" cy="100" r="35" fill="none" stroke="url(#cyberGradient)" strokeWidth="2" opacity="0.6"/>
          <circle cx="100" cy="100" r="25" fill="none" stroke="url(#cyberGradient)" strokeWidth="2" opacity="0.4"/>

          {/* Aperture blades */}
          <g className="aperture">
            <path d="M 100 75 L 110 90 L 90 90 Z" fill="url(#cyberGradient)" opacity="0.7"/>
            <path d="M 125 100 L 110 110 L 110 90 Z" fill="url(#cyberGradient)" opacity="0.7"/>
            <path d="M 100 125 L 90 110 L 110 110 Z" fill="url(#cyberGradient)" opacity="0.7"/>
            <path d="M 75 100 L 90 90 L 90 110 Z" fill="url(#cyberGradient)" opacity="0.7"/>
          </g>

          {/* Cyber grid lines */}
          <line x1="60" y1="100" x2="30" y2="70" stroke="#00f0ff" strokeWidth="2" opacity="0.5" className="grid-line"/>
          <line x1="60" y1="100" x2="30" y2="130" stroke="#ff00ff" strokeWidth="2" opacity="0.5" className="grid-line"/>
          <line x1="140" y1="100" x2="170" y2="70" stroke="#ff0080" strokeWidth="2" opacity="0.5" className="grid-line"/>
          <line x1="140" y1="100" x2="170" y2="130" stroke="#00f0ff" strokeWidth="2" opacity="0.5" className="grid-line"/>

          {/* Circuit elements */}
          <circle cx="30" cy="70" r="4" fill="#00f0ff" filter="url(#glow)"/>
          <circle cx="30" cy="130" r="4" fill="#ff00ff" filter="url(#glow)"/>
          <circle cx="170" cy="70" r="4" fill="#ff0080" filter="url(#glow)"/>
          <circle cx="170" cy="130" r="4" fill="#00f0ff" filter="url(#glow)"/>

          {/* YC text */}
          <text x="210" y="95" fontFamily="'Orbitron', 'Arial Black', sans-serif" fontSize="52" fontWeight="900" fill="url(#textGradient)" filter="url(#textGlow)">YC</text>

          {/* STUDIO text */}
          <text x="210" y="125" fontFamily="'Orbitron', 'Arial', sans-serif" fontSize="28" fontWeight="600" fill="url(#textGradient)" letterSpacing="4" opacity="0.9">STUDIO</text>

          {/* Cyber accent line */}
          <line x1="210" y1="135" x2="370" y2="135" stroke="url(#cyberGradient)" strokeWidth="2" opacity="0.6"/>

          {/* Small tech details */}
          <rect x="210" y="140" width="8" height="2" fill="#00f0ff" opacity="0.8"/>
          <rect x="222" y="140" width="15" height="2" fill="#ff00ff" opacity="0.8"/>
          <rect x="241" y="140" width="10" height="2" fill="#ff0080" opacity="0.8"/>
        </svg>
      </div>

      <style jsx>{`
        .container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
          padding: 20px;
        }

        .logo-wrapper {
          background: rgba(0, 0, 0, 0.5);
          padding: 60px;
          border-radius: 20px;
          box-shadow: 0 0 50px rgba(0, 240, 255, 0.3);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(0, 240, 255, 0.2);
        }

        .logo {
          width: 100%;
          max-width: 600px;
          height: auto;
          filter: drop-shadow(0 0 20px rgba(255, 0, 255, 0.4));
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.8;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.02);
          }
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse-grid {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.7;
          }
        }

        .pulse-ring {
          animation: pulse 2s ease-in-out infinite;
        }

        .aperture {
          transform-origin: 100px 100px;
          animation: rotate 20s linear infinite;
        }

        .grid-line {
          animation: pulse-grid 3s ease-in-out infinite;
        }

        @media (max-width: 768px) {
          .logo-wrapper {
            padding: 30px;
          }
        }
      `}</style>
    </div>
  );
}
