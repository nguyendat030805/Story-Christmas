import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Snowfall } from '../animations/Snowfall'
import { config } from '../data/config'

const stars = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 53.7) % 100, y: (i * 31.3) % 70, r: (i % 3) * 0.5 + 0.7, d: 2 + (i % 5) * 0.7, delay: (i % 9) * 0.35,
}))

/** Nền đêm cố định phía sau toàn bộ hành trình, có parallax khi cuộn. */
export function NightBackdrop() {
  const { scrollYProgress } = useScroll()
  const hills1 = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const hills2 = useTransform(scrollYProgress, [0, 1], ['0%', '-16%'])
  const skyShift = useTransform(scrollYProgress, [0, 1], ['0%', '6%'])
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !config.backgroundVideo.src) return

    // Ép các thuộc tính inline/muted ở cấp DOM để trình duyệt mobile không bật player toàn màn hình
    video.muted = true
    video.defaultMuted = true
    video.playsInline = true
    video.disablePictureInPicture = true
    video.disableRemotePlayback = true
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', 'true')
    video.setAttribute('x5-playsinline', 'true')
    video.setAttribute('x5-video-player-type', 'h5')

    let playPending = false
    const playVideo = () => {
      if (playPending || !video.paused || document.visibilityState === 'hidden') return
      playPending = true
      void video.play()
        .catch((error: unknown) => {
          if (!(error instanceof DOMException && (error.name === 'NotAllowedError' || error.name === 'AbortError'))) {
            console.error('Không thể phát video nền:', error)
          }
        })
        .finally(() => { playPending = false })
    }
    const resumeVideo = () => {
      if (video.paused && document.visibilityState !== 'hidden') playVideo()
    }

    playVideo()
    video.addEventListener('loadeddata', resumeVideo)
    video.addEventListener('canplay', resumeVideo)
    video.addEventListener('pause', resumeVideo)
    document.addEventListener('visibilitychange', resumeVideo)
    window.addEventListener('pointerdown', resumeVideo, { passive: true })
    window.addEventListener('touchstart', resumeVideo, { passive: true })

    return () => {
      video.removeEventListener('loadeddata', resumeVideo)
      video.removeEventListener('canplay', resumeVideo)
      video.removeEventListener('pause', resumeVideo)
      document.removeEventListener('visibilitychange', resumeVideo)
      window.removeEventListener('pointerdown', resumeVideo)
      window.removeEventListener('touchstart', resumeVideo)
    }
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
      style={{ pointerEvents: 'none', touchAction: 'none', transform: 'translateZ(0)' }}
      aria-hidden
    >
      {config.backgroundVideo.src && (
        <video
          ref={videoRef}
          className="bg-video pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
          style={{ pointerEvents: 'none', touchAction: 'none', WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}
          src={config.backgroundVideo.src}
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          preload="auto"
        />
      )}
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
