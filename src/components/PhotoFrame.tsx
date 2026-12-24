import type { CSSProperties } from 'react'

interface Props { src: string; alt: string; className?: string; style?: CSSProperties; label?: string }

/** Ảnh có lazy loading. Nếu chưa có ảnh thật sẽ hiện khung chờ để thay sau. */
export function PhotoFrame({ src = '', alt, className = '', style, label = 'Đặt ảnh của hai bạn' }: Props) {
  if (!src) {
    return (
      <div className={`photo-placeholder ${className}`} style={style} role="img" aria-label={alt}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M21 16l-5-5-9 8" />
        </svg>
        <span>{label}</span>
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className={`object-cover ${className}`} style={style} />
}
