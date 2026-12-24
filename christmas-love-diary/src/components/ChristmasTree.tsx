/** Cây thông Noel phát sáng, vẽ bằng SVG. */
export function ChristmasTree({ className = '' }: { className?: string }) {
  const baubles = [
    [100, 70, '#f0c75e'], [78, 108, '#ff6f9c'], [124, 112, '#f6ecd9'], [60, 150, '#f0c75e'],
    [100, 146, '#ff6f9c'], [140, 152, '#f0c75e'], [44, 196, '#f6ecd9'], [84, 192, '#f0c75e'],
    [122, 198, '#ff6f9c'], [158, 194, '#f6ecd9'],
  ] as const
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden>
      <defs>
        <radialGradient id="treeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f0c75e" stopOpacity=".55" /><stop offset="100%" stopColor="#f0c75e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pineG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c7a55" /><stop offset="100%" stopColor="#10382a" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="140" r="120" fill="url(#treeGlow)" className="twinkle" style={{ ['--d' as string]: '4s' }} />
      <rect x="92" y="222" width="16" height="26" rx="2" fill="#4b2f1b" />
      <path d="M100 18 L142 86 H120 L160 150 H132 L176 222 H24 L68 150 H40 L80 86 H58 Z" fill="url(#pineG)" />
      <path d="M100 18 L58 86 H80 L40 150 H68 L24 222 H100Z" fill="#0a2a1e" opacity=".45" />
      {/* dây đèn */}
      <path d="M62 92 Q100 112 138 92 M44 156 Q100 182 156 156 M30 214 Q100 240 170 214" fill="none" stroke="#f0dba5" strokeOpacity=".55" strokeWidth="1.200" />
      {baubles.map(([x, y, c], i) => (
        <g key={i} className="twinkle" style={{ ['--delay' as string]: `${(i % 5) * 0.5}s`, transformOrigin: `${x}px ${y}px` }}>
          <circle cx={x} cy={y} r="9" fill={c} opacity=".25" />
          <circle cx={x} cy={y} r="3.800" fill={c} />
        </g>
      ))}
      <path d="M100 2 l4 11 12 1-9 8 3 12-10-7-10 7 3-12-9-8 12-1z" fill="#f0c75e" className="twinkle" style={{ transformOrigin: '100px 14px' }} />
    </svg>
  )
}
