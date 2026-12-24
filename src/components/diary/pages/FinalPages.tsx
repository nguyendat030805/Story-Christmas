import { config } from '../../../data/config'
import { PageShell, PageTitle } from '../PageShell'
import { Handwriting } from '../../Handwriting'
import { Heart, Star } from '../../Stickers'

export function FinalPage() {
  const f = config.diary.finalPage
  return (
    <PageShell side="right">
      <PageTitle sub="Thư tình cuối cùng">{f.heading}</PageTitle>
      <div className="flex flex-col items-center" style={{ gap: '4.5cqw' }}>
        <Handwriting delay={0.3} duration={3.8} className="text-[#4a3626]" style={{ fontSize: '4.6cqw', lineHeight: 1.55 }}>{f.letter}</Handwriting>
        <Star size="5cqw" className="twinkle" />
        <p className="text-center font-serif italic text-[#6b5638]" style={{ fontSize: '4.2cqw', lineHeight: 1.5, maxWidth: '88%' }}>{f.futureNote}</p>
        <div className="flex flex-col items-center" style={{ gap: '2cqw' }}>
          <Handwriting delay={0.8} duration={2.2} className="text-[#5b1a28]" style={{ fontSize: '9.5cqw' }}>{f.signature}</Handwriting>
          <svg viewBox="0 0 120 12" style={{ width: '36cqw' }} aria-hidden>
            <path d="M2 8 C 25 0, 45 12, 70 5 S 105 3, 118 7" fill="none" stroke="#5b1a28" strokeWidth="1.400" strokeLinecap="round" strokeDasharray="200" strokeDashoffset="200" style={{ animation: 'draw 2s ease-out 1.6s forwards' }} />
          </svg>
        </div>
        <Heart size="6.5cqw" className="floaty" />
      </div>
    </PageShell>
  )
}
