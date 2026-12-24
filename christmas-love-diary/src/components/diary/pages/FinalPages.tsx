import { config } from '../../../data/config'
import { PageShell, PageTitle } from '../PageShell'
import { Handwriting } from '../../Handwriting'
import { Heart, Star } from '../../Stickers'

export function FinalLetterPage() {
  const f = config.diary.finalPage
  return (
    <PageShell side="left">
      <PageTitle sub="Thư tình cuối cùng">{f.heading}</PageTitle>
      <Handwriting delay={0.3} duration={4.5} className="text-[#4a3626]" style={{ fontSize: '5.2cqw', lineHeight: 1.6 }}>{f.letter}</Handwriting>
      <Heart size="6cqw" className="absolute floaty" style={{ right: '9cqw', bottom: '12cqw' }} />
    </PageShell>
  )
}

export function FinalSignaturePage() {
  const f = config.diary.finalPage
  return (
    <PageShell side="right">
      <div className="flex h-full flex-col items-center justify-center text-center" style={{ gap: '5cqw' }}>
        <Star size="6cqw" className="twinkle" />
        <p className="font-serif italic text-[#6b5638]" style={{ fontSize: '4.6cqw', lineHeight: 1.6, maxWidth: '85%' }}>{f.futureNote}</p>
        <Handwriting delay={0.5} duration={2.4} className="text-[#7a1f43]" style={{ fontSize: '11cqw' }}>{f.signature}</Handwriting>
        <svg viewBox="0 0 120 12" style={{ width: '40cqw' }} aria-hidden>
          <path d="M2 8 C 25 0, 45 12, 70 5 S 105 3, 118 7" fill="none" stroke="#7a1f43" strokeWidth="1.400" strokeLinecap="round" strokeDasharray="200" strokeDashoffset="200" style={{ animation: 'draw 2s ease-out 1.6s forwards' }} />
        </svg>
        <Heart size="8cqw" className="floaty" />
      </div>
    </PageShell>
  )
}
