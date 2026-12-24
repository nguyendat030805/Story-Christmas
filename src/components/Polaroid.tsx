import { PhotoFrame } from './PhotoFrame'
import { Tape } from './Stickers'

interface Props {
  photo: string; caption: string; date: string
  rotate?: number; onOpen?: () => void; delay?: number; compact?: boolean
}

/** Ảnh Polaroid: ảnh "hiện hình" dần như đang rửa phim. */
export function Polaroid({ photo, caption, date, rotate = 0, onOpen, delay = 0, compact = false }: Props) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="relative block bg-snow text-left shadow-[0_6px_14px_rgba(60,35,10,.28)]"
      style={{
        transform: `rotate(${rotate}deg)`,
        padding: compact ? '2.2cqw 2.2cqw 0' : '3.2cqw 3.2cqw 0',
        width: '100%',
        cursor: onOpen ? 'zoom-in' : 'default',
      }}
      aria-label={`${caption}, ${date}`}
    >
      <Tape className="absolute left-1/2 -top-2 -translate-x-1/2" style={{ transform: 'translateX(-50%) rotate(-3deg)' }} />
      <div className="relative overflow-hidden" style={{ aspectRatio: '1 / 1' }}>
        <PhotoFrame src={photo} alt={caption} className="polaroid-develop h-full w-full" style={{ animationDelay: `${delay}s` }} />
      </div>
      <div style={{ padding: compact ? '1.4cqw 0 2cqw' : '2.2cqw 0 3cqw' }}>
        <div className="font-hand leading-tight text-[#4a3626]" style={{ fontSize: compact ? '3.7cqw' : '4.6cqw' }}>{caption}</div>
        <div className="font-serif italic text-[#8a7350]" style={{ fontSize: compact ? '2.6cqw' : '3cqw' }}>{date}</div>
      </div>
    </button>
  )
}
