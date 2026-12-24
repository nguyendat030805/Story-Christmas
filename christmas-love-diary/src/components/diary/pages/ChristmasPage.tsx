import { config } from '../../../data/config'
import { PageShell, PageTitle } from '../PageShell'
import { PhotoFrame } from '../../PhotoFrame'
import { Handwriting } from '../../Handwriting'
import { Pine, Bell, Star, Candy, Snowflake } from '../../Stickers'

export function ChristmasPage({ onOpen }: { onOpen: (src: string, cap: string) => void }) {
  const c = config.diary.christmas
  return (
    <PageShell side="right">
      <Star size="5cqw" className="absolute twinkle" style={{ right: '10cqw', top: '7cqw' }} />
      <PageTitle sub="Mùa của những điều ước">{c.heading}</PageTitle>
      <div className="relative mx-auto bg-snow shadow-[0_5px_12px_rgba(60,35,10,.25)]" style={{ width: '70%', padding: '2.4cqw', transform: 'rotate(1.5deg)' }}>
        <button type="button" className="block w-full" onClick={() => c.photo && onOpen(c.photo, c.heading)} style={{ cursor: c.photo ? 'zoom-in' : 'default' }}>
          <PhotoFrame src={c.photo} alt={c.heading} className="polaroid-develop w-full" style={{ aspectRatio: '4 / 3' }} />
        </button>
      </div>
      <p className="text-center font-serif italic text-[#6b5638]" style={{ fontSize: '3.9cqw', lineHeight: 1.5, margin: '4cqw 2cqw 2cqw' }}>{c.memory}</p>
      <Handwriting className="text-center text-[#d14a78]" style={{ fontSize: '5.2cqw', lineHeight: 1.3 }} delay={0.6} duration={3}>{c.wish}</Handwriting>
      <Pine size="12cqw" className="absolute floaty" style={{ left: '6cqw', bottom: '7cqw' }} />
      <Bell size="8cqw" className="absolute floaty" style={{ left: '22cqw', bottom: '9cqw', ['--delay' as string]: '1s', ['--r' as string]: '8deg' }} />
      <Candy size="7cqw" className="absolute" style={{ right: '8cqw', bottom: '8cqw', transform: 'rotate(20deg)' }} />
      <Snowflake size="7cqw" color="#9fb4a8" className="absolute twinkle" style={{ right: '22cqw', top: '30cqw' }} />
    </PageShell>
  )
}
