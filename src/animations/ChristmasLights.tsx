const COLORS = ['#e8444f', '#f0c75e', '#5fbf7a', '#f6ecd9', '#e8444f', '#f0c75e']

/** Dây đèn Giáng Sinh nhấp nháy, vẽ bằng SVG. */
export function ChristmasLights({ className = '' }: { className?: string }) {
  const n = 18
  return (
    <svg className={`pointer-events-none w-full ${className}`} viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden>
      <path d="M0 8 Q 250 60 500 14 T 1000 10" fill="none" stroke="#06140e" strokeWidth="2" />
      {Array.from({ length: n }, (_, i) => {
        const x = (i + 0.5) * (1000 / n)
        const y = 12 + Math.sin((i / n) * Math.PI * 2.2) * 16 + 18
        const c = COLORS[i % COLORS.length]
        return (
          <g key={i} className="twinkle" style={{ ['--delay' as string]: `${(i % 6) * 0.4}s`, transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y} r="11" fill={c} opacity="0.22" />
            <ellipse cx={x} cy={y + 2} rx="4.2" ry="6" fill={c} />
          </g>
        )
      })}
    </svg>
  )
}
