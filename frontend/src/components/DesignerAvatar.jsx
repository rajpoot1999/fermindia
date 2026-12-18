export default function DesignerAvatar({ seed = 1 }) {
  const palettes = [
    ['#f3d5a5', '#1b4a32', '#b48a4a'],
    ['#f0c9b2', '#2a3a2b', '#9a7a56'],
    ['#e8d3b7', '#3b4a3d', '#c89c5f'],
    ['#f5e0c3', '#143826', '#a98562'],
  ];
  const p = palettes[seed % palettes.length];
  return (
    <svg viewBox="0 0 160 160" className="w-full h-full block">
      <rect width="160" height="160" fill={p[1]} />
      <circle cx="80" cy="66" r="30" fill={p[0]} />
      <path d="M30 160 C 30 110 130 110 130 160 Z" fill={p[2]} />
      <rect x="70" y="40" width="20" height="18" rx="4" fill={p[1]} />
    </svg>
  );
}
