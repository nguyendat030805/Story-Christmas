import { useReducedMotion } from '../hooks/useReducedMotion'

/** Ông già Noel và hai chú tuần lộc (mũi hồng phát sáng), vẽ bằng SVG, quay mặt sang phải. */
function Sleigh() {
  const reindeer = (x: number, key: string) => (
    <g key={key} transform={`translate(${x} 0)`}>
      <path d="M44 60 q-8-14 2-20 M52 58 q6-16 -4-24" stroke="#d9b080" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <ellipse cx="30" cy="68" rx="22" ry="11" fill="#9a6a4a" />
      <path d="M12 76 l-3 18 M22 78 l-2 18 M38 78 l3 18 M46 76 l5 16" stroke="#7a4f36" strokeWidth="3.500" strokeLinecap="round" className="santa-leg" />
      <path d="M46 62 l12-14" stroke="#9a6a4a" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="62" cy="46" rx="9" ry="7" fill="#a87654" />
      <circle cx="69" cy="48" r="4" fill="#ff5c8a" /><circle cx="69" cy="48" r="9" fill="#ff5c8a" opacity=".3" />
      <circle cx="61" cy="43" r="1.400" fill="#2a1a12" />
    </g>
  )
  return (
    <svg viewBox="0 0 330 120" width="330" height="120" aria-hidden style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="trail" x1="1" x2="0"><stop offset="0" stopColor="#ffd6e4" stopOpacity=".85" /><stop offset="1" stopColor="#ffd6e4" stopOpacity="0" /></linearGradient>
      </defs>
      <rect x="-200" y="88" width="270" height="3" rx="2" fill="url(#trail)" />
      <rect x="-150" y="96" width="210" height="2" rx="1" fill="url(#trail)" opacity=".6" />
      {/* dây cương */}
      <path d="M150 62 Q 190 58 236 62 M100 66 Q 120 60 150 62" stroke="#f7e2b4" strokeWidth="1.400" fill="none" />
      {reindeer(160, 'a')}
      {reindeer(222, 'b')}
      {/* xe trượt tuyết */}
      <path d="M20 66 h86 q10 0 8 12 q-4 18-30 18 h-52 q-18 0-22-14 q-2-10 10-16z" fill="#e0668f" />
      <path d="M20 66 h86" stroke="#f7e2b4" strokeWidth="3" />
      <path d="M2 104 q40 8 100 2 q14-1 20-14" stroke="#e3c07a" strokeWidth="3.500" fill="none" strokeLinecap="round" />
      {/* bao quà */}
      <path d="M26 66 q-16-22 6-30 q22-6 22 16 l-2 14z" fill="#b83a63" />
      <circle cx="40" cy="38" r="3" fill="#e3c07a" />
      {/* ông già Noel */}
      <circle cx="82" cy="52" r="15" fill="#d92b57" />
      <circle cx="84" cy="36" r="9" fill="#ffd9c4" />
      <path d="M76 40 q8 18 18 0 q-2 14-9 14 q-7 0-9-14z" fill="#fff" />
      <path d="M74 33 q10-16 22-2 l-2 5 h-18z" fill="#d92b57" />
      <circle cx="74" cy="32" r="3.500" fill="#fff" />
      <rect x="74" y="33" width="20" height="4" rx="2" fill="#fff" />
      {/* lấp lánh */}
      <g fill="#fff"><circle cx="-30" cy="84" r="2" className="twinkle" /><circle cx="-80" cy="94" r="1.600" className="twinkle" style={{ ['--delay' as string]: '.6s' }} /><circle cx="-130" cy="88" r="2" className="twinkle" style={{ ['--delay' as string]: '1.1s' }} /></g>
    </svg>
  )
}

interface Props { top: string; scale?: number; back?: boolean; delay?: number; duration?: number }

export function SantaSleigh({ top, scale = 1, back, delay, duration }: Props) {
  const reduced = useReducedMotion()
  if (reduced) return null
  return (
    <div
      className={`pointer-events-none fixed left-0 z-[15] ${back ? 'santa-back' : 'santa-fly'}`}
      style={{ top, ['--sdelay' as string]: `${delay ?? 2}s`, ['--sd' as string]: `${duration ?? 30}s`, willChange: 'transform' }}
      aria-hidden
    >
      <div style={{ transform: `scale(${scale}) ${back ? 'scaleX(-1)' : ''}`, transformOrigin: 'left top' }}>
        <div className="santa-bob drop-shadow-[0_0_14px_rgba(255,170,200,.5)]"><Sleigh /></div>
      </div>
    </div>
  )
}
