import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { config } from '../data/config'

interface AudioApi {
  musicOn: boolean
  toggleMusic: () => void
  startMusic: () => void
  flipSoundOn: boolean
  toggleFlipSound: () => void
  playFlip: () => void
  hasMusic: boolean
}
const Ctx = createContext<AudioApi | null>(null)

/** Tiếng lật giấy tổng hợp bằng Web Audio (dùng khi không có file mp3). */
function synthFlip(ctx: AudioContext) {
  const len = Math.floor(ctx.sampleRate * 0.22)
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2)
  const src = ctx.createBufferSource(); src.buffer = buf
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = 0.7
  const g = ctx.createGain(); g.gain.value = 0.18
  src.connect(f).connect(g).connect(ctx.destination)
  src.start()
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const music = useRef<HTMLAudioElement | null>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const [musicOn, setMusicOn] = useState(false)
  const [flipSoundOn, setFlipSoundOn] = useState(false)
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
    playFlip: () => {
      if (!flipSoundOn) return
      try {
        ctxRef.current ??= new AudioContext()
        void ctxRef.current.resume()
        synthFlip(ctxRef.current)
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
