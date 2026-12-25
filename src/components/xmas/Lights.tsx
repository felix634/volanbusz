const COLORS = ['#ffd000', '#e5283a', '#37b56c', '#f2eee4'];
// 160 px-es füzérszakaszok; 24 db a legszélesebb kijelzőt is lefedi
const SWAGS = Array.from({ length: 24 }, (_, i) => i);
const BULBS = [
  { x: 20, y: 15 },
  { x: 60, y: 23 },
  { x: 100, y: 23 },
  { x: 140, y: 15 },
];

export default function Lights({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none flex overflow-hidden ${className ?? ''}`}>
      {SWAGS.map((s) => (
        <svg key={s} viewBox="0 0 160 48" className="h-12 w-40 shrink-0">
          <path d="M0 4Q80 42 160 4" fill="none" stroke="#3b4a40" strokeWidth="2" />
          {BULBS.map((b, i) => (
            <g key={i} className="xmas-bulb" style={{ animationDelay: `${((s + i) % 4) * -0.6}s` }}>
              <circle cx={b.x} cy={b.y + 8} r="11" fill={COLORS[i]} opacity=".18" />
              <rect x={b.x - 2.5} y={b.y - 3} width="5" height="5" fill="#3b4a40" />
              <ellipse cx={b.x} cy={b.y + 8} rx="4.5" ry="6.5" fill={COLORS[i]} />
            </g>
          ))}
        </svg>
      ))}
    </div>
  );
}
