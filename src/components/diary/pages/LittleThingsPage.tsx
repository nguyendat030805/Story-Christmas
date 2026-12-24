import { config } from '../../../data/config'
import { PageShell, PageTitle } from '../PageShell'
import { Handwriting } from '../../Handwriting'
import { Heart, Holly } from '../../Stickers'

export function LittleThings() {
  const { heading, notes } = config.diary.littleThings
  return (
    <PageShell side="right">
      <PageTitle sub="Những điều nhỏ bé">{heading}</PageTitle>
      <ul className="m-0 list-none p-0" style={{ display: 'flex', flexDirection: 'column', gap: '3.4cqw' }}>
        {notes.map((n, i) => (
          <li key={n} className="flex items-start" style={{ gap: '2.4cqw' }}>
            <Heart size="4.2cqw" className="mt-[.6cqw] shrink-0 floaty" style={{ ['--delay' as string]: `${i * 0.5}s` }} />
            <Handwriting delay={0.4 + i * 0.7} duration={1.6} className="text-[#4a3626]" style={{ fontSize: '4.7cqw', lineHeight: 1.3 }}>{n}</Handwriting>
          </li>
        ))}
      </ul>
      <Holly size="14cqw" className="absolute" style={{ right: '6cqw', bottom: '9cqw', transform: 'rotate(-8deg)' }} />
    </PageShell>
  )
}
