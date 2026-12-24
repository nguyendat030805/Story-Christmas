import { AnimatePresence, motion } from 'framer-motion'
import { config } from '../data/config'
import { Reveal } from '../animations/Reveal'
import { useLoveCounter } from '../hooks/useLoveCounter'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Heart } from '../components/Stickers'

function Unit({ value, label, pad }: { value: number; label: string; pad: number }) {
  const reduced = useReducedMotion()
  const text = String(value).padStart(pad, '0')
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-[1.15em] min-w-[2ch] items-center justify-center overflow-hidden text-[clamp(3rem,14vw,5.6rem)] leading-none">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            className="gold-text font-display font-semibold tabular-nums"
            initial={reduced ? false : { y: '60%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduced ? undefined : { y: '-60%', opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 font-serif text-[0.7rem] uppercase tracking-[.4em] text-cream/70 md:text-xs">{label}</span>
    </div>
  )
}

export function CounterSection() {
  const t = useLoveCounter(config.couple.startDate)
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 py-24 text-center">
      <Reveal>
        <p className="font-script text-[clamp(1.7rem,5vw,2.6rem)] text-cream/95">{config.counter.heading}</p>
      </Reveal>
      <Reveal delay={0.2} className="mt-10 grid grid-cols-2 gap-x-10 gap-y-9 sm:flex sm:flex-wrap sm:items-start sm:justify-center sm:gap-x-8 md:gap-x-12">
        <Unit value={t.days} label="ngày" pad={1} />
        <span className="hidden pt-3 text-4xl text-rose/60 md:block">:</span>
        <Unit value={t.hours} label="giờ" pad={2} />
        <span className="hidden pt-3 text-4xl text-rose/60 md:block">:</span>
        <Unit value={t.minutes} label="phút" pad={2} />
        <span className="hidden pt-3 text-4xl text-rose/60 md:block">:</span>
        <Unit value={t.seconds} label="giây" pad={2} />
      </Reveal>
      <Reveal delay={0.4} className="mt-12 flex items-center gap-3 font-serif italic text-cream/70">
        <Heart size={18} className="floaty" /> {config.counter.footnote} <Heart size={18} className="floaty" style={{ ['--delay' as string]: '1s' }} />
      </Reveal>
      <motion.div className="absolute bottom-8 font-serif text-xs tracking-[.4em] text-blush/70" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.4 }}>
        CUỘN XUỐNG ↓
      </motion.div>
    </section>
  )
}
