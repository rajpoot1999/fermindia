export default function RoomImg({ palette = ['#c6b79a', '#7b8b76', '#2a3a2b'], label = '', vibe = 'living' }) {
  const [c1, c2, c3] = palette;
  const scenes = {
    living: (
      <g>
        <rect x="0" y="0" width="800" height="600" fill={c1} />
        <rect x="0" y="420" width="800" height="180" fill="#b89c7a" />
        <rect x="80" y="110" width="640" height="310" fill={c2} opacity=".85" />
        <rect x="100" y="140" width="220" height="270" fill="#f3ead7" />
        <rect x="340" y="140" width="220" height="270" fill="#eadfc4" />
        <rect x="580" y="140" width="140" height="270" fill="#f3ead7" />
        <rect x="140" y="440" width="520" height="120" rx="20" fill={c3} />
        <rect x="200" y="420" width="80" height="30" rx="6" fill="#4a3826" />
        <circle cx="690" cy="300" r="40" fill="#e9c97a" opacity=".8" />
        <rect x="660" y="340" width="60" height="180" fill="#5a4a36" />
        <rect x="80" y="520" width="640" height="10" fill="#4e3a24" />
      </g>
    ),
    kitchen: (
      <g>
        <rect x="0" y="0" width="800" height="600" fill="#eaddc1" />
        <rect x="0" y="380" width="800" height="220" fill="#b78758" />
        <rect x="60" y="120" width="680" height="260" fill={c2} />
        <rect x="80" y="140" width="160" height="220" fill="#fff" opacity=".9" />
        <rect x="260" y="140" width="160" height="220" fill="#f1e6cf" />
        <rect x="440" y="140" width="160" height="220" fill="#fff" opacity=".9" />
        <rect x="620" y="140" width="100" height="220" fill="#e7d9b8" />
        <rect x="100" y="400" width="600" height="100" fill={c3} />
        <rect x="100" y="400" width="600" height="20" fill="#1c1c1c" />
        <circle cx="200" cy="470" r="8" fill="#c9b897" />
        <circle cx="300" cy="470" r="8" fill="#c9b897" />
        <rect x="470" y="430" width="180" height="60" rx="8" fill="#2a2a2a" />
      </g>
    ),
    bedroom: (
      <g>
        <rect x="0" y="0" width="800" height="600" fill={c1} />
        <rect x="0" y="440" width="800" height="160" fill="#8a6f52" />
        <rect x="100" y="80" width="600" height="360" fill={c2} opacity=".7" />
        <rect x="160" y="300" width="480" height="180" rx="10" fill="#f8f2e6" />
        <rect x="160" y="270" width="480" height="60" fill={c3} />
        <rect x="190" y="330" width="180" height="90" rx="8" fill="#fff" />
        <rect x="420" y="330" width="180" height="90" rx="8" fill="#fff" />
        <circle cx="120" cy="200" r="30" fill="#eac786" />
        <rect x="110" y="230" width="20" height="200" fill="#5a4a36" />
      </g>
    ),
    bath: (
      <g>
        <rect x="0" y="0" width="800" height="600" fill="#dfe8ea" />
        <rect x="0" y="460" width="800" height="140" fill="#9db4b0" />
        <rect x="80" y="100" width="300" height="340" fill={c2} opacity=".8" />
        <rect x="100" y="120" width="260" height="300" fill="#fff" opacity=".7" />
        <circle cx="230" cy="280" r="60" fill="#e4edee" />
        <rect x="430" y="300" width="300" height="160" rx="30" fill="#fff" />
        <rect x="440" y="310" width="280" height="140" rx="22" fill="#e9eff0" />
        <circle cx="580" cy="200" r="36" fill={c3} />
      </g>
    ),
    office: (
      <g>
        <rect x="0" y="0" width="800" height="600" fill={c1} />
        <rect x="0" y="420" width="800" height="180" fill="#8e7a5c" />
        <rect x="60" y="100" width="680" height="320" fill={c2} opacity=".85" />
        <rect x="220" y="330" width="360" height="100" fill={c3} />
        <rect x="260" y="200" width="280" height="130" fill="#1a1a1a" />
        <rect x="280" y="220" width="240" height="90" fill="#9ec5b5" />
      </g>
    ),
    dining: (
      <g>
        <rect x="0" y="0" width="800" height="600" fill={c1} />
        <rect x="0" y="420" width="800" height="180" fill="#9a7a56" />
        <ellipse cx="400" cy="440" rx="240" ry="30" fill={c3} />
        <rect x="160" y="320" width="480" height="20" fill={c3} />
        <rect x="200" y="340" width="20" height="100" fill="#3a2a1c" />
        <rect x="580" y="340" width="20" height="100" fill="#3a2a1c" />
        <circle cx="300" cy="315" r="12" fill="#d7c9a6" />
        <circle cx="400" cy="315" r="12" fill="#d7c9a6" />
        <circle cx="500" cy="315" r="12" fill="#d7c9a6" />
        <rect x="320" y="60" width="160" height="40" rx="20" fill={c2} />
        <path d="M400 100 L400 180" stroke="#5a4a36" strokeWidth="4" />
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      {scenes[vibe] || scenes.living}
      {label && (
        <text x="400" y="580" textAnchor="middle" fontFamily="Inter" fontSize="14" fill="#fff" opacity=".75">
          {label}
        </text>
      )}
    </svg>
  );
}
