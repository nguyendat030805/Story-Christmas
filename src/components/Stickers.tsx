import type { CSSProperties } from 'react'

interface S { size?: number | string; className?: string; style?: CSSProperties }
const base = (size: S['size']) => ({ width: size ?? 32, height: size ?? 32 })

export const Heart = ({ size, className, style, color = '#a3213a' }: S & { color?: string }) => (
  <svg viewBox="0 0 24 24" {...base(size)} className={className} style={style} aria-hidden>
    <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8 3 4.5 6.4 4.5c2 0 3.7 1.1 5.6 3.2 1.9-2.1 3.6-3.2 5.6-3.2 3.4 0 5.5 3.500 4 7.2C19.500 16.400 12 21 12 21z" fill={color} />
    <path d="M6.500 6.500c-1.400.2-2.300 1.400-2.200 2.800" stroke="#fff" strokeOpacity=".45" strokeWidth="1.200" fill="none" strokeLinecap="round" />
  </svg>
)

export const Pine = ({ size, className, style }: S) => (
  <svg viewBox="0 0 48 64" {...base(size)} className={className} style={style} aria-hidden>
    <rect x="21" y="52" width="6" height="10" rx="1" fill="#5a3b22" />
    <path d="M24 4 L38 24 H30 L42 40 H32 L46 56 H2 L16 40 H6 L18 24 H10 Z" fill="#1d5a3e" />
    <path d="M24 4 L10 24 H18 L6 40 H16 L2 56 H24Z" fill="#14402c" opacity=".55" />
    <circle cx="24" cy="4" r="3" fill="#f0c75e" />
    <circle cx="18" cy="30" r="2" fill="#d9b873" /><circle cx="30" cy="44" r="2" fill="#c7364b" /><circle cx="16" cy="48" r="2" fill="#f6ecd9" />
  </svg>
)

export const Bell = ({ size, className, style }: S) => (
  <svg viewBox="0 0 40 44" {...base(size)} className={className} style={style} aria-hidden>
    <path d="M20 4c-7 0-11 5-11 13v8l-4 6h30l-4-6v-8c0-8-4-13-11-13z" fill="#d9b873" />
    <path d="M20 4c-7 0-11 5-11 13v8l-4 6h15z" fill="#a9822f" opacity=".35" />
    <circle cx="20" cy="38" r="4" fill="#a9822f" />
    <path d="M14 8c3-4 9-4 12 0" stroke="#c7364b" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
)

export const Star = ({ size, className, style, color = '#d9b873' }: S & { color?: string }) => (
  <svg viewBox="0 0 24 24" {...base(size)} className={className} style={style} aria-hidden>
    <path d="M12 1l2.600 7.400L22 9.500l-5.800 4.800L18 22l-6-4.200L6 22l1.800-7.700L2 9.500l7.400-1.100z" fill={color} />
  </svg>
)

export const Holly = ({ size, className, style }: S) => (
  <svg viewBox="0 0 56 40" {...base(size)} className={className} style={style} aria-hidden>
    <path d="M28 22C20 10 8 12 4 18c6 2 8 8 14 6 3-1 7-1 10-2z" fill="#1d5a3e" />
    <path d="M28 22c8-12 20-10 24-4-6 2-8 8-14 6-3-1-7-1-10-2z" fill="#256e4b" />
    <circle cx="24" cy="26" r="5" fill="#b4233c" /><circle cx="33" cy="27" r="5" fill="#c7364b" /><circle cx="28.500" cy="32" r="5" fill="#a11d33" />
  </svg>
)

export const Candy = ({ size, className, style }: S) => (
  <svg viewBox="0 0 32 48" {...base(size)} className={className} style={style} aria-hidden>
    <path d="M10 46V16a8 8 0 0 1 16 0" fill="none" stroke="#f6ecd9" strokeWidth="6" strokeLinecap="round" />
    <path d="M10 46V16a8 8 0 0 1 16 0" fill="none" stroke="#b4233c" strokeWidth="6" strokeLinecap="round" strokeDasharray="5 6" />
  </svg>
)

export const Snowflake = ({ size, className, style, color = '#ffffff' }: S & { color?: string }) => (
  <svg viewBox="0 0 24 24" {...base(size)} className={className} style={style} aria-hidden fill="none" stroke={color} strokeWidth="1.400" strokeLinecap="round">
    <path d="M12 2v20M3.300 7l17.400 10M3.300 17L20.700 7M9 3.500L12 6l3-2.500M9 20.500L12 18l3 2.500" />
  </svg>
)

/** Washi tape dán góc ảnh. */
export const Tape = ({ className, style, color = 'rgba(217,184,115,.55)' }: S & { color?: string }) => (
  <div className={className} style={{ width: 64, height: 20, background: color, boxShadow: '0 1px 2px rgba(0,0,0,.15)', backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,.25) 0 4px, transparent 4px 8px)', ...style }} aria-hidden />
)
