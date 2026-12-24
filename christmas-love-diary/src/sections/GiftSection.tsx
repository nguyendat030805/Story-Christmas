import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { config } from '../data/config'
import { Reveal } from '../animations/Reveal'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Star } from '../components/Stickers'

const sparks = Array.from({ length: 22 }, (_, i) => ({
  x: ((i * 37) % 100) - 50, d: 1.6 + (i % 6) * 0.35, delay: (i % 8) * 0.18, s: 5 + (i % 4) * 3,
}))

export function GiftSection() {
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const g = config.gift

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 py-24 text-center">
      <Reveal>
        <h2 className="gold-text font-title text-[clamp(2.8rem,10vw,4.6rem)] leading-tight">{g.heading}</h2>
        <p className="mt-2 font-serif italic text-cream/70">{open ? 'Mở rồi nè…' : g.hint}</p>
      </Reveal>

      <div className="relative mt-14 h-[260px] w-[240px]">
        {/* ánh sáng vàng */}
        <AnimatePresence>
          {open && (
            <motion.div className="absolute left-1/2 top-[30%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(240,199,94,.65), rgba(240,199,94,0) 65%)' }}
              initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }} />
          )}
        </AnimatePresence>
        {/* hạt bay lên */}
        {open && !reduced && sparks.map((p, i) => (
          <span key={i} className="pointer-events-none absolute left-1/2 top-[30%]" style={{ marginLeft: p.x * 1.6, animation: `rise ${p.d}s ease-out ${p.delay}s infinite` }}>
            <Star size={p.s} color={i % 3 ? '#f0dba5' : '#fff'} />
          </span>
        ))}

        <motion.button
          type="button" onClick={() => setOpen(true)} disabled={open}
          className="relative block h-full w-full cursor-pointer disabled:cursor-default"
          style={{ animation: open || reduced ? 'none' : 'shake 2.8s ease-in-out infinite' }}
          whileHover={open ? undefined : { scale: 1.04 }} aria-label="Mở hộp quà"
        >
          <svg viewBox="0 0 240 260" className="h-full w-full overflow-visible drop-shadow-[0_18px_24px_rgba(0,0,0,.5)]" aria-hidden>
            {/* thân hộp */}
            <rect x="30" y="110" width="180" height="140" rx="4" fill="#c2456f" />
            <rect x="30" y="110" width="60" height="140" fill="#000" opacity=".12" />
            <rect x="108" y="110" width="24" height="140" fill="#d9b873" />
            {/* nắp hộp */}
            <motion.g animate={open ? { y: -70, rotate: -22, x: -26 } : { y: 0, rotate: 0, x: 0 }} transition={{ type: 'spring', stiffness: 70, damping: 11 }} style={{ transformOrigin: '30px 110px' }}>
              <rect x="20" y="78" width="200" height="36" rx="4" fill="#e0668f" />
              <rect x="108" y="78" width="24" height="36" fill="#e9cf93" />
              <path d="M120 78 C 90 36, 52 52, 84 78 Z" fill="#d9b873" />
              <path d="M120 78 C 150 36, 188 52, 156 78 Z" fill="#c9a559" />
              <circle cx="120" cy="76" r="9" fill="#e9cf93" />
            </motion.g>
          </svg>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="relative z-10 mt-6 max-w-lg" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1.1 }}>
            <p className="font-script text-[clamp(1.4rem,3.6vw,2rem)] leading-snug text-cream">{g.message}</p>
            <p className="mt-4 inline-block rounded-sm border border-gold/60 px-4 py-2 font-serif text-sm tracking-widest text-gold-light">🎁 {g.secret}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
