import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface P { x: number; y: number; vx: number; vy: number; life: number; max: number; hue: number }

/** Pháo hoa hình trái tim. Chỉ chạy khi `active`. */
export function HeartFireworks({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!active) return
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf = 0, timer = 0
    let parts: P[] = []

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const burst = () => {
      const cx = w * (0.18 + Math.random() * 0.64)
      const cy = h * (0.14 + Math.random() * 0.34)
      const scale = (w < 640 ? 3.2 : 5.2) * (0.8 + Math.random() * 0.5)
      const hue = [335, 345, 320, 40, 350][Math.floor(Math.random() * 4)]
      const n = reduced ? 40 : 90
      for (let i = 0; i < n; i++) {
        const t = (i / n) * Math.PI * 2
        // Đường cong trái tim chuẩn
        const hx = 16 * Math.pow(Math.sin(t), 3)
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
        const k = 0.045
        parts.push({
          x: cx, y: cy, vx: hx * scale * k * 0.9, vy: hy * scale * k * 0.9,
          life: 0, max: 90 + Math.random() * 30, hue,
        })
      }
    }

    const loop = () => {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0,0,0,0.16)'
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      parts = parts.filter((p) => p.life < p.max)
      for (const p of parts) {
        p.life++
        p.x += p.vx; p.y += p.vy
        p.vx *= 0.955; p.vy = p.vy * 0.955 + 0.018
        const a = 1 - p.life / p.max
        ctx.beginPath()
        ctx.fillStyle = `hsla(${p.hue},90%,68%,${a})`
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(loop)
    }
    burst()
    timer = window.setInterval(burst, reduced ? 3500 : 1900)
    loop()

    return () => {
      cancelAnimationFrame(raf); clearInterval(timer)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, w, h)
    }
  }, [active, reduced])

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
}
