import { config } from '../../../data/config'
import { Heart, Star, Snowflake } from '../../Stickers'
import { PageShell } from '../PageShell'
import { Handwriting } from '../../Handwriting'

function formatStart(iso: string) {
  const d = new Date(iso)
  return `${String(d.getDate()).padStart(2, '0')} · ${String(d.getMonth() + 1).padStart(2, '0')} · ${d.getFullYear()}`
}

export function FrontCover() {
  const { couple, diary } = config
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        containerType: 'size',
        background:
          'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,.14), transparent 55%), linear-gradient(135deg, #7a1d31 0%, #5a1424 55%, #3f0c19 100%)',
        boxShadow: 'inset 0 0 0 1.2cqw rgba(0,0,0,.16), inset 3cqw 0 4cqw -2cqw rgba(0,0,0,.45)',
      }}
    >
      {/* texture vải bìa */}
      <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.35) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,.25) 0 1px, transparent 1px 3px)' }} />
      {/* viền vàng dập nổi */}
      <div className="absolute" style={{ inset: '6cqw', border: '0.5cqw solid rgba(217,184,115,.85)', borderRadius: '1cqw' }} />
      <div className="absolute" style={{ inset: '8cqw', border: '0.25cqw solid rgba(217,184,115,.5)', borderRadius: '.6cqw' }} />

      <div className="relative flex h-full flex-col items-center justify-center text-center" style={{ padding: '14cqw 12cqw', gap: '5cqw' }}>
        <Star size="9cqw" />
        <h2 className="gold-text emboss font-display font-bold" style={{ fontSize: '9.2cqw', lineHeight: 1.2, letterSpacing: '.12em' }}>
          {diary.coverTitle.split(' ').reduce<string[]>((acc, w, i) => { if (i % 2 === 0) acc.push(w); else acc[acc.length - 1] += ' ' + w; return acc }, []).map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </h2>
        <div className="flex items-center" style={{ gap: '3cqw' }}>
          <span style={{ width: '12cqw', height: 1, background: '#d9b873' }} />
          <Heart size="5cqw" color="#d9b873" />
          <span style={{ width: '12cqw', height: 1, background: '#d9b873' }} />
        </div>
        <p className="gold-text font-hand" style={{ fontSize: '8cqw' }}>
          {couple.me} &amp; {couple.partner}
        </p>
        <p className="font-serif tracking-[.3em] text-[#e9cf93]" style={{ fontSize: '3.8cqw' }}>
          {formatStart(couple.startDate)}
        </p>
        <Snowflake size="6cqw" color="#e9cf93" className="opacity-70" />
      </div>
      {/* Ruy băng đánh dấu trang thò ra ở mép dưới */}
      <div className="absolute" style={{ right: '14cqw', bottom: '-2cqw', width: '5cqw', height: '16cqw', background: 'linear-gradient(90deg,#8d1f33,#b5304a,#8d1f33)', clipPath: 'polygon(0 0,100% 0,100% 100%,50% 82%,0 100%)', filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.45))' }} aria-hidden />
    </div>
  )
}

export function Dedication() {
  const { couple } = config
  return (
    <PageShell side="left">
      <div className="flex h-full flex-col items-center justify-center text-center" style={{ gap: '4cqw' }}>
        <Heart size="7cqw" />
        <Handwriting className="text-[#5b1a28]" style={{ fontSize: '9cqw' }}>Dành tặng</Handwriting>
        <Handwriting delay={1.2} className="text-[#4a3626]" style={{ fontSize: '10cqw' }}>{couple.partner}</Handwriting>
        <p className="max-w-[80%] font-serif italic text-[#7a6446]" style={{ fontSize: '4cqw', lineHeight: 1.6 }}>
          Mỗi trang là một mảnh nhỏ của chúng mình. Lật chậm thôi, để kỷ niệm kịp hiện ra.
        </p>
      </div>
    </PageShell>
  )
}

export function BackCover() {
  return (
    <div
      className="relative h-full w-full"
      style={{
        containerType: 'size',
        background: 'linear-gradient(135deg, #5a1424 0%, #3f0c19 100%)',
        boxShadow: 'inset 0 0 0 1.2cqw rgba(0,0,0,.16), inset -3cqw 0 4cqw -2cqw rgba(0,0,0,.45)',
      }}
    >
      <div className="absolute" style={{ inset: '6cqw', border: '0.4cqw solid rgba(217,184,115,.6)', borderRadius: '1cqw' }} />
      <div className="flex h-full items-center justify-center">
        <Heart size="10cqw" color="#d9b873" />
      </div>
    </div>
  )
}
