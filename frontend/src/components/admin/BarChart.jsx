export default function BarChart({ data = [], labels = [], max, color = 'var(--fern-700)', height = 200 }) {
  const m = max || Math.max(...data) * 1.1;
  const w = 100 / data.length;
  return (
    <svg viewBox={`0 0 100 ${height / 2}`} className="w-full" preserveAspectRatio="none" style={{ height: `${height}px` }}>
      {data.map((v, i) => {
        const h = (v / m) * (height / 2 - 20);
        return (
          <g key={i}>
            <rect
              x={i * w + w * 0.15}
              y={height / 2 - h - 12}
              width={w * 0.7}
              height={h}
              rx="1"
              fill={color}
              opacity={i === data.length - 1 ? 1 : 0.7}
            />
            {labels[i] && (
              <text x={i * w + w / 2} y={height / 2 - 2} textAnchor="middle" fontSize="3.5" fill="#999">
                {labels[i]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function LineChart({ data = [], height = 180, color = 'var(--fern-700)' }) {
  if (!data.length) return null;
  const max = Math.max(...data) * 1.1;
  const min = Math.min(...data) * 0.9;
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = ((max - v) / range) * (height - 20) + 10;
    return `${x},${y}`;
  }).join(' ');
  const area = `0,${height} ${points} 100,${height}`;
  return (
    <svg viewBox={`0 0 100 ${height}`} className="w-full" preserveAspectRatio="none" style={{ height: `${height}px` }}>
      <defs>
        <linearGradient id="lg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.25"/>
          <stop offset="1" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon fill="url(#lg)" points={area}/>
      <polyline fill="none" stroke={color} strokeWidth="1.5" points={points} vectorEffect="non-scaling-stroke"/>
    </svg>
  );
}

export function DonutChart({ segments = [], size = 140 }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const r = 40;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size}>
      <circle cx="50" cy="50" r={r} fill="none" stroke="#f0f0f0" strokeWidth="14"/>
      {segments.map((s, i) => {
        const len = (s.value / total) * c;
        const circle = (
          <circle
            key={i}
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="14"
            strokeDasharray={`${len} ${c}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 50 50)"
          />
        );
        offset += len;
        return circle;
      })}
    </svg>
  );
}
