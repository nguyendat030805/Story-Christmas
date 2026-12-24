import type { ReactNode } from 'react'

interface Props { side: 'left' | 'right'; children: ReactNode; className?: string }

/** Khung một trang giấy kem. Dùng container query nên chữ co giãn theo kích thước trang. */
export function PageShell({ side, children, className = '' }: Props) {
  return (
    <div className={`paper page-${side} relative h-full w-full overflow-hidden ${className}`} style={{ containerType: 'size' }}>
      {/* Lớp trong mang padding: đơn vị cqw phải tính theo khung trang bên ngoài, không phải theo chính nó */}
      <div className="absolute inset-0 overflow-hidden" style={{ padding: '8cqw 8cqw 9cqw' }}>
        {children}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-[3cqw] text-center font-serif text-[#a08a64]" style={{ fontSize: '2.8cqw' }} aria-hidden>
        ✦
      </div>
    </div>
  )
}

export function PageTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <header className="text-center" style={{ marginBottom: '4cqw' }}>
      <h3 className="font-display font-semibold text-[#7a1f43]" style={{ fontSize: '6.4cqw', letterSpacing: '.04em' }}>{children}</h3>
      {sub && <p className="font-serif italic text-[#8a7350]" style={{ fontSize: '3.4cqw' }}>{sub}</p>}
      <div className="mx-auto" style={{ width: '22cqw', height: 1, marginTop: '2cqw', background: 'linear-gradient(90deg, transparent, #b48e45, transparent)' }} />
    </header>
  )
}
