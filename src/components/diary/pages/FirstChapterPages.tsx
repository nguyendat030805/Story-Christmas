import { config } from '../../../data/config'
import { PageShell, PageTitle } from '../PageShell'
import { PhotoFrame } from '../../PhotoFrame'
import { Handwriting } from '../../Handwriting'
import { Tape, Heart } from '../../Stickers'

export function FirstChapterPhoto({ onOpen }: { onOpen: (src: string, cap: string) => void }) {
  const c = config.diary.firstChapter
  return (
    <PageShell side="right">
      <PageTitle sub="Chương một">First Chapter</PageTitle>
      <div className="relative mx-auto" style={{ width: '78%', transform: 'rotate(-1.5deg)' }}>
        <Tape className="absolute -top-2 left-1/2" style={{ transform: 'translateX(-50%) rotate(2deg)' }} />
        <button type="button" onClick={() => c.photo && onOpen(c.photo, c.heading)} className="block w-full bg-snow shadow-[0_6px_14px_rgba(60,35,10,.28)]" style={{ padding: '3cqw', cursor: c.photo ? 'zoom-in' : 'default' }}>
          <PhotoFrame src={c.photo} alt={c.heading} className="polaroid-develop w-full" style={{ aspectRatio: '4 / 5' }} />
        </button>
      </div>
      <p className="text-center font-serif italic text-[#8a7350]" style={{ fontSize: '3.6cqw', marginTop: '4cqw' }}>{c.date}</p>
    </PageShell>
  )
}

export function FirstChapterStory() {
  const c = config.diary.firstChapter
  return (
    <PageShell side="left">
      <div className="flex h-full flex-col justify-center" style={{ gap: '4cqw' }}>
        <Handwriting as="h3" className="text-center text-[#5b1a28]" style={{ fontSize: '8cqw' }}>{c.heading}</Handwriting>
        <Handwriting delay={1} duration={3.5} className="text-[#4a3626]" style={{ fontSize: '5.2cqw', lineHeight: 1.55 }}>
          {c.story}
        </Handwriting>
        <div className="flex justify-end"><Heart size="6cqw" className="floaty" /></div>
      </div>
    </PageShell>
  )
}
