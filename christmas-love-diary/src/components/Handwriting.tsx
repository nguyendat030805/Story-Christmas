import type { CSSProperties, ElementType, ReactNode } from 'react'

interface Props { children: ReactNode; delay?: number; duration?: number; as?: ElementType; className?: string; style?: CSSProperties }

/**
 * Hiệu ứng viết tay.
 * - Dòng ngắn: chữ được "viết ra" từ trái sang phải.
 * - Đoạn dài nhiều dòng: từng từ hiện dần như mực thấm giấy (tránh việc cả khối bị cắt theo cột).
 */
export function Handwriting({ children, delay = 0, duration = 2.2, as: Tag = 'p', className = '', style }: Props) {
  if (typeof children === 'string' && children.length > 48) {
    const words = children.split(' ')
    const step = duration / words.length
    return (
      <Tag className={`font-hand ${className}`} style={style}>
        {words.map((w, i) => (
          <span key={i} className="ink-word" style={{ animationDelay: `${delay + i * step}s` }}>{w}{i < words.length - 1 ? ' ' : ''}</span>
        ))}
      </Tag>
    )
  }
  return (
    <Tag className={`handwrite font-hand ${className}`} style={{ ['--delay' as string]: `${delay}s`, ['--hw' as string]: `${duration}s`, ...style }}>
      {children}
    </Tag>
  )
}
