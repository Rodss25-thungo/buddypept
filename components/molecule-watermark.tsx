/**
 * Faint molecule drawing behind a section. Decorative only: hidden from screen
 * readers, ignores clicks. The parent needs `relative isolate overflow-hidden`;
 * size and position come from `className`.
 */
const RINGS = [
  [80, 82],
  [149.3, 82],
  [114.6, 142],
] as const;

// Hexagon corners, relative to the ring's center.
const HEX = [
  [34.6, 20],
  [0, 40],
  [-34.6, 20],
  [-34.6, -20],
  [0, -40],
  [34.6, -20],
] as const;

export function MoleculeWatermark({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 260 260"
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 fill-none stroke-brand-500 stroke-2 opacity-15 ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {RINGS.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <polygon points={HEX.map(([x, y]) => `${cx + x},${cy + y}`).join(' ')} />
          <line x1={cx + 34.6} y1={cy + 20} x2={cx + 59} y2={cy + 34} />
          <circle cx={cx + 63} cy={cy + 36.4} r="5.2" />
          <line x1={cx - 34.6} y1={cy + 20} x2={cx - 59} y2={cy + 34} />
          <circle cx={cx - 63} cy={cy + 36.4} r="5.2" />
          <circle cx={cx} cy={cy + 40} r="4" className="fill-brand-500" />
          <circle cx={cx - 34.6} cy={cy - 20} r="4" className="fill-brand-500" />
          <circle cx={cx + 34.6} cy={cy - 20} r="4" className="fill-brand-500" />
        </g>
      ))}
      <polyline points="183.9,142 214,168 205,208 232,236" />
      <circle cx="214" cy="168" r="7" />
      <circle cx="205" cy="208" r="5" className="fill-brand-500" />
      <circle cx="232" cy="236" r="9" />
    </svg>
  );
}
