import { useInView, motion } from 'framer-motion'
import { useRef } from 'react'
import { config } from '../data/config'
import { HeartFireworks } from '../animations/HeartFireworks'
import { Snowfall } from '../animations/Snowfall'
import { Reveal } from '../animations/Reveal'

export function FinaleSection({ onReplay }: { onReplay: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const f = config.finale

  return (
    <section id="finale" ref={ref} className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-24 text-center"
      style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(2,8,12,.85) 25%, #02070b 100%)' }}>
      <HeartFireworks active={inView} />
      <Snowfall density={0.7} />
      <Reveal className="relative z-10">
        <h2 className="gold-text font-display text-[clamp(2.2rem,7vw,4.8rem)] font-bold leading-tight">{f.message}</h2>
        <p className="mx-auto mt-5 max-w-md font-hand text-[clamp(1.4rem,3.6vw,2.2rem)] text-cream/90">{f.subMessage}</p>
      </Reveal>
      <motion.button
        type="button" onClick={onReplay}
        className="relative z-10 mt-12 rounded-full border border-gold/70 px-8 py-3 font-serif text-sm tracking-[.25em] text-gold-light backdrop-blur transition hover:bg-gold/10"
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
      >
        {f.replay.toUpperCase()}
      </motion.button>
    </section>
  )
}
