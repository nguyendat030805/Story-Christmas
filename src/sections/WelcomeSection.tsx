import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useState } from 'react'
import { config } from '../data/config'
import { Snowfall } from '../animations/Snowfall'
import { ChristmasLights } from '../animations/ChristmasLights'
import { ChristmasTree } from '../components/ChristmasTree'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useAudio } from '../hooks/useAudio'

const forest = Array.from({ length: 16 }, (_, i) => ({ x: i * 6.6 - 2, h: 22 + ((i * 37) % 26), o: 0.55 + ((i * 13) % 4) * 0.1 }))

export function WelcomeSection({ onStart }: { onStart: () => void }) {
  const { welcome, couple } = config
  const reduced = useReducedMotion()
  const { startMusic } = useAudio()
  const [leaving, setLeaving] = useState(false)

  // Parallax theo con trỏ
  const mx = useMotionValue(0); const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 40, damping: 18 }); const sy = useSpring(my, { stiffness: 40, damping: 18 })
  const farX = useTransform(sx, (v) => v * -10); const farY = useTransform(sy, (v) => v * -6)
  const nearX = useTransform(sx, (v) => v * -22); const treeX = useTransform(sx, (v) => v * 8)

  const go = () => {
    if (leaving) return
    setLeaving(true)
    startMusic() // phát nhạc chỉ sau khi người dùng bấm
    window.setTimeout(onStart, reduced ? 100 : 1250)
  }

  return (
    <motion.section
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 20%, #1b4a38 0%, #0c2a1e 50%, #050f0a 100%)' }}
      onPointerMove={(e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5) }}
      animate={leaving ? { scale: reduced ? 1 : 1.55, opacity: 0 } : { scale: 1, opacity: 1 }}
      transition={{ duration: leaving ? 1.2 : 0.6, ease: [0.65, 0, 0.35, 1] }}
      aria-label="Màn hình chào"
    >
      {/* trăng */}
      <motion.div className="absolute right-[9%] top-[36%] h-14 w-14 rounded-full md:h-20 md:w-20" style={{ x: farX, y: farY, background: 'radial-gradient(circle at 35% 35%, #fffbea, #f0dba5 70%)', boxShadow: '0 0 60px 20px rgba(240,219,165,.25)' }} />

      {/* rừng thông xa */}
      <motion.svg className="absolute bottom-0 left-0 w-[110%]" style={{ x: farX }} viewBox="0 0 100 50" preserveAspectRatio="none" height="46%">
        {forest.map((t, i) => (
          <path key={i} d={`M${t.x} 50 L${t.x + 3.3} ${50 - t.h} L${t.x + 6.6} 50Z`} fill="#0a2a1d" opacity={t.o} />
        ))}
      </motion.svg>
      {/* rừng thông gần */}
      <motion.svg className="absolute bottom-0 left-[-5%] w-[110%]" style={{ x: nearX }} viewBox="0 0 100 50" preserveAspectRatio="none" height="34%">
        {forest.map((t, i) => (
          <path key={i} d={`M${t.x + 2} 50 L${t.x + 5} ${50 - t.h * 0.9} L${t.x + 8} 50Z`} fill="#04120b" />
        ))}
        <rect x="0" y="46" width="100" height="4" fill="#e9eef0" opacity=".9" />
      </motion.svg>

      <ChristmasLights className="absolute left-0 top-0 h-16 md:h-20" />
      <Snowfall />

      <motion.div className="absolute bottom-[13%] left-1/2 -translate-x-1/2" style={{ x: treeX, height: 'min(41vh, 400px)' }}>
        <ChristmasTree className="h-full w-auto drop-shadow-[0_0_30px_rgba(240,199,94,.35)]" />
      </motion.div>

      <div className="relative z-10 flex h-full flex-col items-center px-6 pt-[10vh] text-center">
        <motion.p className="font-serif text-xl tracking-[.5em] text-gold/80 md:text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1.2 }}>
          ✦ 24 · 10 · 2022 ✦
        </motion.p>
        <motion.h1
          className="gold-text mt-3 font-display text-[clamp(2.1rem,7vw,5rem)] font-bold leading-tight"
          initial={reduced ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.6, duration: 1.6, ease: 'easeOut' }}
        >
          {welcome.title}
        </motion.h1>
        <motion.p className="mt-3 font-hand text-[clamp(1.6rem,4.5vw,2.6rem)] text-cream" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1.4 }}>
          {couple.me} <span className="text-[#e8444f]">♥</span> {couple.partner}
        </motion.p>
        <motion.p className="mt-2 max-w-md font-serif text-base italic text-cream/70 md:text-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1.4 }}>
          {welcome.subtitle}
        </motion.p>

        <motion.button
          type="button" onClick={go}
          className="absolute bottom-[4vh] rounded-full border border-gold bg-burgundy/80 px-8 py-3 font-serif text-sm tracking-[.25em] text-gold-light shadow-[0_0_30px_rgba(217,184,115,.3)] backdrop-blur transition hover:bg-burgundy md:text-base"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, duration: 1 }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
        >
          {welcome.button.toUpperCase()}
        </motion.button>
      </div>
    </motion.section>
  )
}
