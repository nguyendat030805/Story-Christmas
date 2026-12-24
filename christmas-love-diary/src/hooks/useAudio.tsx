import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { config } from '../data/config'

interface AudioApi {
  musicOn: boolean
  toggleMusic: () => void
  startMusic: () => void
  flipSoundOn: boolean
  toggleFlipSound: () => void
  playFlip: (settle?: boolean) => void
  hasMusic: boolean
}
const Ctx = createContext<AudioApi | null>(null)

/** Tiếng lật giấy tổng hợp bằng Web Audio: tiếng xào xạc + tiếng "phạch" nhỏ khi trang hạ xuống. */
function synthFlip(ctx: AudioContext, settle = false) {
  const now = ctx.currentTime
  const dur = settle ? 0.09 : 0.34
  const len = Math.floor(ctx.sampleRate * dur)
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) {
    const t = i / len
    const env = settle ? Math.pow(1 - t, 3) : Math.sin(Math.PI * Math.min(1, t * 1.15)) * Math.pow(1 - t, 0.9)
    d[i] = (Math.random() * 2 - 1) * env * (Math.random() > 0.93 ? 1.6 : 1) // lẫn tiếng sột soạt
  }
  const src = ctx.createBufferSource(); src.buffer = buf
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'
  f.frequency.setValueAtTime(settle ? 900 : 1800, now)
  if (!settle) f.frequency.exponentialRampToValueAtTime(4200, now + dur)
  f.Q.value = 0.8
  const g = ctx.createGain(); g.gain.value = settle ? 0.22 : 0.32
  src.connect(f).connect(g).connect(ctx.destination)
  src.start(now)
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const music = useRef<HTMLAudioElement | null>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const [musicOn, setMusicOn] = useState(false)
  const [flipSoundOn, setFlipSoundOn] = useState(true)
  const hasMusic = !!config.music.src

  useEffect(() => {
    if (!hasMusic) return
    const a = new Audio(config.music.src)
    a.loop = true; a.volume = config.music.volume; a.preload = 'none'
    music.current = a
    return () => { a.pause(); music.current = null }
  }, [hasMusic])

  const play = useCallback(() => {
    music.current?.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false))
  }, [])
  const pause = useCallback(() => { music.current?.pause(); setMusicOn(false) }, [])

  const api = useMemo<AudioApi>(() => ({
    musicOn, hasMusic, flipSoundOn,
    // Chỉ phát sau tương tác của người dùng (được gọi từ onClick)
    startMusic: () => { if (!musicOn) play() },
    toggleMusic: () => (musicOn ? pause() : play()),
    toggleFlipSound: () => setFlipSoundOn((v) => !v),
    playFlip: (settle = false) => {
      if (!flipSoundOn) return
      try {
        if (config.music.flipSound && !settle) {
          const a = new Audio(config.music.flipSound); a.volume = 0.7
          a.onerror = () => { ctxRef.current ??= new AudioContext(); synthFlip(ctxRef.current) }
          void a.play().catch(() => {})
          return
        }
        ctxRef.current ??= new AudioContext()
        void ctxRef.current.resume()
        synthFlip(ctxRef.current, settle)
      } catch { /* bỏ qua */ }
    },
  }), [musicOn, flipSoundOn, hasMusic, play, pause])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useAudio() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useAudio must be inside AudioProvider')
  return v
}
