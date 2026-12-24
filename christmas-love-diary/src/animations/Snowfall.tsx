import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface Props { density?: number; className?: string }

/** Tuyết rơi bằng canvas; tự giảm mật độ trên mobile, tạm dừng khi tab ẩn. */
export function Snowfall({ density = 1, className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let w = 0, h = 0, raf = 0, running = true
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    type Flake = { x: number; y: number; r: number; s: number; d: number; a: number }
    let flakes: Flake[] = []

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const base = w < 640 ? 45 : 110
      const count = reduced ? Math.floor(base * 0.3) : Math.floor(base * density)
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 2.4 + 0.6, s: Math.random() * 0.7 + 0.25,
        d: Math.random() * Math.PI * 2, a: Math.random() * 0.5 + 0.35,
      }))
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        if (!reduced) {
          f.d += 0.008
          f.y += f.s + f.r * 0.12
          f.x += Math.sin(f.d) * 0.35
          if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w }
        }
        ctx.beginPath()
        ctx.fillStyle = `rgba(255,255,255,${f.a})`
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    draw()

    const vis = () => {
      running = !document.hidden
      if (running && !reduced) { cancelAnimationFrame(raf); draw() }
    }
    document.addEventListener('visibilitychange', vis)
    return () => {
      running = false; cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', vis)
    }
  }, [density, reduced])

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden />
}
