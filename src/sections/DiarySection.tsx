import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../animations/Reveal'
import { DiaryBook } from '../components/diary/DiaryBook'

export function DiarySection() {
  const ref = useRef<HTMLElement>(null)
  const [mount, setMount] = useState(false)

  // Chỉ dựng cuốn sách khi gần tới vùng nhìn thấy, để trang đầu nhẹ hơn
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setMount(true); io.disconnect() } }, { rootMargin: '300px' })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section id="diary" ref={ref} className="relative flex min-h-screen flex-col items-center justify-center px-3 py-20 md:px-8">
      <Reveal className="mb-8 text-center">
        <p className="font-serif text-xs tracking-[.5em] text-gold/80">NHẬT KÝ CỦA CHÚNG MÌNH</p>
        <h2 className="gold-text mt-2 font-display text-[clamp(1.8rem,5vw,3.2rem)]">Our Christmas Love Diary</h2>
      </Reveal>
      <div className="w-full">{mount ? <DiaryBook /> : <div style={{ height: 'min(76vh, 780px)' }} />}</div>
    </section>
  )
}
