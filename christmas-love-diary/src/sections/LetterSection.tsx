import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { config } from '../data/config'
import { Reveal } from '../animations/Reveal'
import { Handwriting } from '../components/Handwriting'
import { useTypewriter } from '../hooks/useTypewriter'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function LetterSection() {
  const [open, setOpen] = useState(false)
  const [showLetter, setShowLetter] = useState(false)
  const reduced = useReducedMotion()
  const l = config.letter
  const fullText = [l.greeting, ...l.body].join('\n\n')
  const { shown, done } = useTypewriter(fullText, showLetter, 34, reduced)

  const openIt = () => {
    if (open) return
    setOpen(true)
    window.setTimeout(() => setShowLetter(true), reduced ? 50 : 900)
  }

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 py-24 text-center">
      <Reveal>
        <h2 className="gold-text font-title text-[clamp(2.8rem,10vw,4.6rem)] leading-tight">{l.heading}</h2>
        <p className="mt-2 font-serif italic text-cream/70">{open ? '' : l.hint}</p>
      </Reveal>

      {/* Phong thư */}
      <div className="relative mt-10" style={{ width: 'min(340px, 84vw)', aspectRatio: '3 / 2', perspective: 900 }}>
        <div className="absolute inset-0 rounded-[3px]" style={{ background: 'linear-gradient(135deg,#e9d7ae,#d8c08a)', boxShadow: '0 16px 30px rgba(0,0,0,.5)' }} />
        {/* mặt trước phong thư */}
        <div className="absolute inset-0" style={{ clipPath: 'polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)', background: 'linear-gradient(135deg,#efe0b9,#dcc590)' }} />
        <div className="absolute inset-0" style={{ clipPath: 'polygon(0 100%, 50% 42%, 100% 100%)', background: 'rgba(120,80,30,.12)' }} />
        {/* nắp phong thư */}
        <motion.div
          className="absolute inset-x-0 top-0 origin-top"
          style={{ height: '60%', clipPath: 'polygon(0 0, 100% 0, 50% 100%)', background: 'linear-gradient(180deg,#e2cb98,#d3b883)', backfaceVisibility: 'hidden', zIndex: open ? 1 : 3 }}
          animate={{ rotateX: open ? 180 : 0 }} transition={{ duration: reduced ? 0 : 0.8, ease: 'easeInOut' }}
        />
        {/* dấu sáp đỏ */}
        <AnimatePresence>
          {!open && (
            <motion.button
              type="button" onClick={openIt} aria-label="Mở thư"
              className="absolute left-1/2 top-[52%] z-[4] -translate-x-1/2 -translate-y-1/2"
              exit={{ scale: 0.6, opacity: 0 }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
              style={{ animation: reduced ? 'none' : 'floaty 3s ease-in-out infinite' }}
            >
              <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden>
                <path d="M34 3c8 0 11 6 18 8s10 10 8 17-4 8-5 15-8 14-17 14-14-6-19-12-6-9-6-17S10 12 20 9s6-6 14-6z" fill="#8d1426" />
                <circle cx="34" cy="34" r="19" fill="none" stroke="#b02238" strokeWidth="2" />
                <path d="M34 46s-11-6.500-11-14c0-4 3-6.500 6-6.500 2.200 0 4 1.200 5 3 1-1.800 2.800-3 5-3 3 0 6 2.500 6 6.500 0 7.500-11 14-11 14z" fill="#b02238" />
              </svg>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Lá thư xuất hiện */}
      <AnimatePresence>
        {showLetter && (
          <motion.article
            className="paper relative z-10 mt-8 w-full max-w-xl px-7 py-9 text-left shadow-[0_20px_40px_rgba(0,0,0,.5)] md:px-12"
            initial={{ opacity: 0, y: 60, rotate: -1.5, scale: 0.92 }} animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className={`whitespace-pre-wrap font-type text-[0.9rem] leading-[1.85] text-[#4a3626] md:text-base ${done ? '' : 'caret'}`}>{shown}</p>
            {done && (
              <motion.div className="mt-6 text-right" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
                <p className="font-serif italic text-[#6b5638]">{l.closing}</p>
                <Handwriting duration={1.8} className="font-title text-6xl text-[#7a1f43]">{l.signature}</Handwriting>
              </motion.div>
            )}
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  )
}
