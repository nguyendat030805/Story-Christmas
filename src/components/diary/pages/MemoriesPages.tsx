import { config } from '../../../data/config'
import { PageShell, PageTitle } from '../PageShell'
import { Polaroid } from '../../Polaroid'
import { Heart } from '../../Stickers'

type Open = (src: string, cap: string) => void
const tilt = [-3, 2.5, 2, -2.5]

function Grid({ from, side, onOpen, title }: { from: number; side: 'left' | 'right'; onOpen: Open; title?: boolean }) {
  const items = config.diary.memories.items.slice(from, from + 2)
  return (
    <PageShell side={side}>
      {title ? <PageTitle sub="Những mảnh ghép nhỏ">{config.diary.memories.heading}</PageTitle> : <div style={{ height: '6cqw' }} />}
      <div className="flex flex-col items-center" style={{ gap: '3cqw' }}>
        {items.map((m, i) => (
          <div key={m.caption} style={{ width: '42%', marginLeft: i % 2 ? '16%' : '-8%' }}>
            <Polaroid photo={m.photo} caption={m.caption} date={m.date} rotate={tilt[from + i] ?? 0} delay={i * 0.4} onOpen={() => m.photo && onOpen(m.photo, m.caption)} />
          </div>
        ))}
      </div>
      <Heart size="5cqw" className="floaty absolute" style={{ right: '8cqw', top: '12cqw' }} />
    </PageShell>
  )
}

export const MemoriesA = ({ onOpen }: { onOpen: Open }) => <Grid from={0} side="right" onOpen={onOpen} title />
export const MemoriesB = ({ onOpen }: { onOpen: Open }) => <Grid from={2} side="left" onOpen={onOpen} />
