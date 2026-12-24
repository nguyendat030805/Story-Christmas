import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Chỉ tải và dựng nội dung khi người xem cuộn gần tới (cả code lẫn hiệu ứng).
 * Dùng cùng React.lazy để mỗi phần là một chunk JS riêng.
 */
export function LazyMount({ children, id, minHeight = '100svh', margin = '300px' }: { children: ReactNode; id?: string; minHeight?: string; margin?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect() } }, { rootMargin: `${margin} 0px` })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [margin])
  return (
    <div ref={ref} id={id} style={{ minHeight: show ? undefined : minHeight }}>
      {show && <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>}
    </div>
  )
}
