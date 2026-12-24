import { config } from '../../../data/config'
import { PageShell, PageTitle } from '../PageShell'
import { PhotoFrame } from '../../PhotoFrame'

type Open = (src: string, cap: string) => void

export function SpecialMoments({ onOpen }: { onOpen: Open }) {
  const { heading, hint, items } = config.diary.specialMoments
  return (
    <PageShell side="right">
      <PageTitle sub={hint}>{heading}</PageTitle>
      <div className="flex flex-col" style={{ gap: '3.6cqw' }}>
        {items.map((m) => (
          <button
            key={m.title}
            type="button"
            onClick={() => m.photo && onOpen(m.photo, `${m.title} · ${m.date}`)}
            className="flex items-center text-left"
            style={{ gap: '3.4cqw', cursor: m.photo ? 'zoom-in' : 'default' }}
          >
            <div className="shrink-0 bg-snow shadow-[0_3px_8px_rgba(60,35,10,.25)]" style={{ width: '24cqw', padding: '1.4cqw' }}>
              <PhotoFrame src={m.photo} alt={m.title} className="polaroid-develop w-full" style={{ aspectRatio: '1 / 1', fontSize: 0 }} label="" />
            </div>
            <div>
              <div className="font-hand text-[#5b1a28]" style={{ fontSize: '5.4cqw', lineHeight: 1.1 }}>{m.title}</div>
              <div className="font-serif italic text-[#8a7350]" style={{ fontSize: '3cqw' }}>{m.date}</div>
              <div className="font-serif text-[#4a3626]" style={{ fontSize: '3.5cqw', lineHeight: 1.35, marginTop: '.8cqw' }}>{m.story}</div>
            </div>
          </button>
        ))}
      </div>
    </PageShell>
  )
}
