import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Snowfall } from '../animations/Snowfall'
import { config } from '../data/config'

const stars = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 53.7) % 100, y: (i * 31.3) % 70, r: (i % 3) * 0.5 + 0.7, d: 2 + (i % 5) * 0.7, delay: (i % 9) * 0.35,
}))

let backgroundVideo: HTMLVideoElement | null = null

function getBackgroundVideo() {
  if (backgroundVideo) return backgroundVideo

  backgroundVideo = document.createElement('video')
  backgroundVideo.className = 'absolute inset-0 h-full w-full object-cover'
  backgroundVideo.src = config.backgroundVideo.src
  backgroundVideo.autoplay = true
  backgroundVideo.loop = true
  backgroundVideo.muted = true
  backgroundVideo.playsInline = true
  backgroundVideo.preload = 'auto'
  return backgroundVideo
}

/** Nền đêm cố định phía sau toàn bộ hành trình, có parallax khi cuộn. */
export function NightBackdrop() {
  const { scrollYProgress } = useScroll()
  const hills1 = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const hills2 = useTransform(scrollYProgress, [0, 1], ['0%', '-16%'])
  const skyShift = useTransform(scrollYProgress, [0, 1], ['0%', '6%'])
  const videoHostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!config.backgroundVideo.src || !videoHostRef.current) return

    const video = getBackgroundVideo()
    videoHostRef.current.appendChild(video)
    let playPending = false
    const playVideo = () => {
      if (playPending || !video.paused) return
      playPending = true
      void video.play()
        .catch((error: unknown) => {
          if (!(error instanceof DOMException && error.name === 'NotAllowedError')) {
            console.error('Không thể phát video nền:', error)
          }
        })
        .finally(() => { playPending = false })
    }
    const resumeVideo = () => {
      if (video.paused) playVideo()
    }

    playVideo()
    window.addEventListener('pointerdown', resumeVideo, { passive: true })
    window.addEventListener('touchstart', resumeVideo, { passive: true })

    return () => {
      window.removeEventListener('pointerdown', resumeVideo)
      window.removeEventListener('touchstart', resumeVideo)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div ref={videoHostRef} className="absolute inset-0" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(5,18,12,.38) 0%, rgba(5,18,12,.58) 100%)' }} />
      <motion.div className="absolute inset-[-8%]" style={{ y: skyShift, background: 'radial-gradient(ellipse at 50% 0%, rgba(28,74,55,.38) 0%, rgba(15,43,32,.48) 45%, rgba(7,20,14,.68) 100%)' }} />
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {stars.map((s, i) => (
          <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#fff6dc" className="twinkle" style={{ ['--d' as string]: `${s.d}s`, ['--delay' as string]: `${s.delay}s` }} />
        ))}
      </svg>
      <motion.svg className="absolute bottom-0 left-0 w-full" style={{ y: hills2 }} viewBox="0 0 1000 200" preserveAspectRatio="none" height="34%">
        <path d="M0 120 Q 120 60 260 110 T 520 90 T 780 105 T 1000 80 V200 H0Z" fill="#0b2318" />
      </motion.svg>
      <motion.svg className="absolute bottom-0 left-0 w-full" style={{ y: hills1 }} viewBox="0 0 1000 200" preserveAspectRatio="none" height="24%">
        <path d="M0 140 Q 150 90 300 130 T 600 120 T 1000 110 V200 H0Z" fill="#06150e" />
      </motion.svg>
      <Snowfall density={0.8} />
    </div>
  )
}
