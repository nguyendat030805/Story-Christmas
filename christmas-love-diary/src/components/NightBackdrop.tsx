import { motion, useScroll, useTransform } from 'framer-motion'
import { Snowfall } from '../animations/Snowfall'

const stars = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 53.7) % 100, y: (i * 31.3) % 70, r: (i % 3) * 0.5 + 0.7, d: 2 + (i % 5) * 0.7, delay: (i % 9) * 0.35,
}))

/** Nền đêm cố định phía sau toàn bộ hành trình, có parallax khi cuộn. */
export function NightBackdrop() {
  const { scrollYProgress } = useScroll()
  const hills1 = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const hills2 = useTransform(scrollYProgress, [0, 1], ['0%', '-16%'])
  const skyShift = useTransform(scrollYProgress, [0, 1], ['0%', '6%'])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <motion.div className="absolute inset-[-8%]" style={{ y: skyShift, background: 'radial-gradient(ellipse at 50% 0%, #6a2850 0%, #3a1a3a 38%, #1b1426 68%, #0c1a17 100%)' }} />
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {stars.map((s, i) => (
          <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#ffe9f1" className="twinkle" style={{ ['--d' as string]: `${s.d}s`, ['--delay' as string]: `${s.delay}s` }} />
        ))}
      </svg>
      <motion.svg className="absolute bottom-0 left-0 w-full" style={{ y: hills2 }} viewBox="0 0 1000 200" preserveAspectRatio="none" height="34%">
        <path d="M0 120 Q 120 60 260 110 T 520 90 T 780 105 T 1000 80 V200 H0Z" fill="#1a1d24" />
      </motion.svg>
      <motion.svg className="absolute bottom-0 left-0 w-full" style={{ y: hills1 }} viewBox="0 0 1000 200" preserveAspectRatio="none" height="24%">
        <path d="M0 140 Q 150 90 300 130 T 600 120 T 1000 110 V200 H0Z" fill="#0a1512" />
      </motion.svg>
      <Snowfall density={0.8} />
    </div>
  )
}
