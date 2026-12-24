import { useEffect, useState } from 'react'

export interface Elapsed { days: number; hours: number; minutes: number; seconds: number }

export function useLoveCounter(startISO: string): Elapsed {
  const start = new Date(startISO).getTime()
  const calc = (): Elapsed => {
    const diff = Math.max(0, Date.now() - start)
    const s = Math.floor(diff / 1000)
    return {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
    }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start])
  return t
}
