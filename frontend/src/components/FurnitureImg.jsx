export default function FurnitureImg({ type = 'sofa', bg = '#f1eadf' }) {
  const items = {
    sofa: (
      <g>
        <rect x="60" y="260" width="480" height="140" rx="20" fill="#3b4a3d" />
        <rect x="80" y="180" width="440" height="100" rx="18" fill="#4a5a4c" />
        <rect x="40" y="260" width="60" height="180" rx="18" fill="#3b4a3d" />
        <rect x="500" y="260" width="60" height="180" rx="18" fill="#3b4a3d" />
        <rect x="80" y="430" width="30" height="40" fill="#1e1e1e" />
        <rect x="490" y="430" width="30" height="40" fill="#1e1e1e" />
      </g>
    ),
    bed: (
      <g>
        <rect x="40" y="280" width="520" height="160" rx="10" fill="#8a5f3b" />
        <rect x="40" y="140" width="520" height="160" rx="10" fill="#b89572" />
        <rect x="100" y="240" width="160" height="60" rx="8" fill="#fff" />
        <rect x="340" y="240" width="160" height="60" rx="8" fill="#fff" />
      </g>
    ),
    chair: (
      <g>
        <rect x="200" y="220" width="200" height="30" rx="8" fill="#8b6b4a" />
        <rect x="200" y="100" width="200" height="130" rx="10" fill="#a98562" />
        <rect x="220" y="250" width="12" height="150" fill="#3a2a1c" />
        <rect x="368" y="250" width="12" height="150" fill="#3a2a1c" />
      </g>
    ),
    table: (
      <g>
        <rect x="100" y="240" width="400" height="22" rx="4" fill="#6b4a2c" />
        <rect x="140" y="260" width="16" height="160" fill="#3a2a1c" />
        <rect x="444" y="260" width="16" height="160" fill="#3a2a1c" />
      </g>
    ),
    cabinet: (
      <g>
        <rect x="140" y="120" width="320" height="320" rx="6" fill="#4b3a26" />
        <rect x="160" y="140" width="135" height="280" fill="#6b4a2c" />
        <rect x="305" y="140" width="135" height="280" fill="#6b4a2c" />
        <circle cx="280" cy="280" r="4" fill="#d9c08a" />
        <circle cx="320" cy="280" r="4" fill="#d9c08a" />
      </g>
    ),
    recliner: (
      <g>
        <rect x="80" y="260" width="440" height="160" rx="24" fill="#2a3a2b" />
        <rect x="80" y="160" width="440" height="140" rx="24" fill="#334833" />
        <rect x="60" y="240" width="60" height="200" rx="18" fill="#2a3a2b" />
        <rect x="480" y="240" width="60" height="200" rx="18" fill="#2a3a2b" />
      </g>
    ),
    wardrobe: (
      <g>
        <rect x="120" y="60" width="360" height="420" rx="6" fill="#4a3a28" />
        <rect x="138" y="80" width="150" height="380" fill="#6b4a2c" />
        <rect x="312" y="80" width="150" height="380" fill="#6b4a2c" />
        <rect x="214" y="260" width="10" height="40" fill="#d6b883" />
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 600 500" className="w-full h-full block" preserveAspectRatio="xMidYMid meet">
      <rect width="600" height="500" fill={bg} />
      {items[type] || items.sofa}
    </svg>
  );
}
