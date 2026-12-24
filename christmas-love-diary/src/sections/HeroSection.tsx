import { motion, useScroll, useTransform } from 'framer-motion'
import { useState } from 'react'
import { config } from '../data/config'
import { Snowfall } from '../animations/Snowfall'
import { ChristmasLights } from '../animations/ChristmasLights'
import { ChristmasTree } from '../components/ChristmasTree'
import { useAudio } from '../hooks/useAudio'

/** Mở đầu: video kỷ niệm lặp vô hạn, câu chữ đè lên, nút cuộn xuống album. */
export function HeroSection() {
  const { hero, couple } = config
  const { startMusic } = useAudio()
  const [videoOk, setVideoOk] = useState(!!hero.video)
  const [playing, setPlaying] = useState(false)
  const { scrollY } = useScroll()
  const textY = useTransform(scrollY, [0, 600], [0, 90])
  const fade = useTransform(scrollY, [0, 500], [1, 0])

  const scrollDown = () => {
    startMusic() // chỉ phát nhạc sau khi người xem chủ động bấm
    document.getElementById('diary')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden" aria-label="Mở đầu">
      {/* Cảnh dự phòng khi chưa có video */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 15%, #5d2447 0%, #2a1530 50%, #0c1a17 100%)' }}>
        <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 opacity-60" style={{ height: 'min(38svh, 360px)' }}>
          <ChristmasTree className="h-full w-auto drop-shadow-[0_0_30px_rgba(255,160,200,.4)]" />
        </div>
      </div>

      {videoOk && (
        <video
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms]"
          style={{ opacity: playing ? 1 : 0 }}
          src={hero.video} poster={hero.poster || undefined}
          autoPlay muted loop playsInline preload="auto"
          onPlaying={() => setPlaying(true)} onError={() => setVideoOk(false)}
        />
      )}
      {/* lớp phủ hồng - mận giúp chữ nổi bật trên mọi video */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(60,18,48,.62) 0%, rgba(40,14,38,.38) 38%, rgba(20,10,24,.72) 100%)' }} />

      <ChristmasLights className="absolute left-0 top-0 h-12 md:h-20" />
      <Snowfall />

      <motion.div className="relative z-10 flex flex-col items-center px-6 pb-28 pt-16 text-center" style={{ y: textY, opacity: fade }}>
        <p className="fade-up font-serif text-[0.7rem] tracking-[.6em] text-blush/90 md:text-sm" style={{ ['--delay' as string]: '.3s' }}> {hero.eyebrow} ✦</p>
        <h1 className="fade-up text-balance gold-text font-title rose-glow mt-2 text-[clamp(3.4rem,13vw,8rem)] leading-[1.02]" style={{ ['--delay' as string]: '.7s' }}>
          {hero.title}
        </h1>
        <p className="fade-up mt-3 font-script text-[clamp(1.5rem,5vw,2.4rem)] text-cream" style={{ ['--delay' as string]: '1.5s' }}>
          {couple.me} <span className="text-rose">♥</span> {couple.partner}
        </p>
        <div className="mt-6 flex max-w-[34rem] flex-col gap-3">
          {hero.lines.map((l, i) => (
            <p key={i} className="fade-up font-serif text-[clamp(1.1rem,3.6vw,1.6rem)] font-medium italic leading-snug text-cream/90 rose-glow" style={{ ['--delay' as string]: `${2.2 + i * 1.3}s` }}>
              {l}
            </p>
          ))}
        </div>
      </motion.div>

      <button
        type="button" onClick={scrollDown}
        className="fade-up absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-blush"
        style={{ ['--delay' as string]: '4.2s' }} aria-label={hero.scrollLabel}
      >
        <span className="font-serif text-xs tracking-[.4em] md:text-sm">{hero.scrollLabel.toUpperCase()}</span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-blush/70 bg-black/20 backdrop-blur" style={{ animation: 'nudge 1.8s ease-in-out infinite' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
        </span>
      </button>
    </section>
  )
}
