import { useEffect, useState } from 'react'

/** Gõ từng ký tự khi `active` = true. Trả về chuỗi hiện tại và trạng thái hoàn tất. */
export function useTypewriter(text: string, active: boolean, speed = 38, instant = false) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) { setN(0); return }
    if (instant) { setN(text.length); return }
    setN(0)
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) { clearInterval(id); return v }
        return v + 1
      })
    }, speed)
    return () => clearInterval(id)
  }, [text, active, speed, instant])
  return { shown: text.slice(0, n), done: n >= text.length }
}
