import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

/** Vệt lấp lánh vàng theo con trỏ (chỉ trên thiết bị có chuột). */
export function CursorSparkle() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let w = 0, h = 0, raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    type S = { x: number; y: number; vx: number; vy: number; life: number }
    let s: S[] = []
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const move = (e: MouseEvent) => {
      for (let i = 0; i < 2; i++)
        s.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 0.8, vy: Math.random() * 0.7 + 0.2, life: 1 })
      if (s.length > 60) s.splice(0, s.length - 60)
    }
    const loop = () => {
      ctx.clearRect(0, 0, w, h)
      s = s.filter((p) => p.life > 0)
      for (const p of s) {
        p.x += p.vx; p.y += p.vy; p.life -= 0.025
        ctx.fillStyle = `rgba(240,219,165,${p.life})`
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6 * p.life + 0.4, 0, Math.PI * 2); ctx.fill()
      }
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('resize', resize)
    loop()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[70] h-full w-full" aria-hidden />
}
