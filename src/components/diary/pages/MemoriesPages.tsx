import { config } from '../../../data/config'
import { PageShell, PageTitle } from '../PageShell'
import { Polaroid } from '../../Polaroid'
import { Heart } from '../../Stickers'

type Open = (src: string, cap: string) => void
const tilt = [-3, 2.5, 2, -2.5]

export function MemoriesPage({ onOpen }: { onOpen: Open }) {
  const items = config.diary.memories.items.slice(0, 4)
  return (
    <PageShell side="right">
      <PageTitle sub="Những mảnh ghép nhỏ">{config.diary.memories.heading}</PageTitle>
      <div className="grid grid-cols-2 items-start justify-items-center" style={{ gap: '3.4cqw 3.2cqw', marginTop: '1cqw' }}>
        {items.map((m, i) => (
          <div key={m.caption} style={{ width: '92%' }}>
            <Polaroid
              compact
              photo={m.photo}
              caption={m.caption}
              date={m.date}
              rotate={tilt[i] ?? 0}
              delay={i * 0.3}
              onOpen={() => m.photo && onOpen(m.photo, m.caption)}
            />
          </div>
        ))}
      </div>
      <Heart size="4.8cqw" className="floaty absolute" style={{ right: '7cqw', top: '9cqw' }} />
    </PageShell>
  )
}
