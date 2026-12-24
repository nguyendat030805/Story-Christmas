import { config } from '../../../data/config'
import { PageShell, PageTitle } from '../PageShell'
import { PhotoFrame } from '../../PhotoFrame'
import { Tape, Star, Pine } from '../../Stickers'

type Open = (src: string, cap: string) => void

export function AdventurePhotos({ onOpen }: { onOpen: Open }) {
  const { heading, items } = config.diary.adventures
  return (
    <PageShell side="left">
      <PageTitle sub="Những nơi mình đã đi qua">{heading}</PageTitle>
      <div className="flex flex-col" style={{ gap: '5cqw' }}>
        {items.map((a, i) => (
          <div key={a.place} className="relative bg-snow shadow-[0_5px_12px_rgba(60,35,10,.25)]" style={{ padding: '2.4cqw', width: '70%', alignSelf: i % 2 ? 'flex-end' : 'flex-start', transform: `rotate(${i % 2 ? 2 : -2}deg)` }}>
            <Tape className="absolute -top-2" style={{ left: '40%', transform: 'rotate(-4deg)' }} />
            <button type="button" className="block w-full" onClick={() => a.photo && onOpen(a.photo, a.place)} style={{ cursor: a.photo ? 'zoom-in' : 'default' }}>
              <PhotoFrame src={a.photo} alt={a.place} className="polaroid-develop w-full" style={{ aspectRatio: '16 / 9' }} />
            </button>
            <div className="flex items-baseline justify-between" style={{ paddingTop: '1.6cqw' }}>
              <span className="font-hand text-[#4a3626]" style={{ fontSize: '5cqw' }}>{a.place}</span>
              <span className="font-serif italic text-[#8a7350]" style={{ fontSize: '3cqw' }}>{a.date}</span>
            </div>
          </div>
        ))}
      </div>
      <Pine size="11cqw" className="absolute floaty" style={{ left: '8cqw', bottom: '8cqw' }} />
    </PageShell>
  )
}

export function AdventureTicket() {
  const { ticket, items } = config.diary.adventures
  return (
    <PageShell side="right">
      <div style={{ height: '5cqw' }} />
      {/* Vé kỷ niệm */}
      <div className="relative mx-auto text-[#f6ecd9]" style={{ width: '88%', padding: '4cqw 5cqw', background: 'linear-gradient(135deg,#6d1a2b,#4a1120)', borderRadius: '1.6cqw', transform: 'rotate(-2deg)', boxShadow: '0 6px 14px rgba(40,10,10,.35)' }}>
        <div className="absolute rounded-full bg-[#f0e3c8]" style={{ width: '4cqw', height: '4cqw', left: '-2cqw', top: '50%', marginTop: '-2cqw' }} />
        <div className="absolute rounded-full bg-[#f0e3c8]" style={{ width: '4cqw', height: '4cqw', right: '-2cqw', top: '50%', marginTop: '-2cqw' }} />
        <div className="flex items-center justify-between font-display tracking-[.25em] text-[#e9cf93]" style={{ fontSize: '3cqw' }}>
          <span>{ticket.label}</span><span>{ticket.code}</span>
        </div>
        <div className="flex items-center justify-between font-display" style={{ margin: '3cqw 0', fontSize: '7cqw' }}>
          <span>{ticket.from}</span>
          <span className="text-[#d9b873]" style={{ fontSize: '5cqw' }}>✈</span>
          <span>{ticket.to}</span>
        </div>
        <div style={{ borderTop: '0.3cqw dashed rgba(233,207,147,.6)', paddingTop: '2cqw' }} className="font-type text-[#e9cf93]">
          <span style={{ fontSize: '2.8cqw' }}>ONE WAY · NO RETURN · ONLY US</span>
        </div>
      </div>

      {/* Bản đồ vẽ tay với các điểm đã đến */}
      <div className="relative mx-auto" style={{ width: '88%', marginTop: '7cqw', aspectRatio: '4 / 3', border: '0.3cqw solid #b48e45', background: '#efe2c3', transform: 'rotate(1.2deg)' }}>
        <svg viewBox="0 0 200 150" className="h-full w-full" aria-hidden>
          <path d="M10 120 C 40 60, 70 130, 100 80 S 160 40, 190 30" fill="none" stroke="#8a7350" strokeWidth="1.600" strokeDasharray="4 4" />
          {items.map((a, i) => {
            const x = 30 + (i * 130) / Math.max(1, items.length - 1 || 1)
            const y = i % 2 ? 60 : 105
            return (
              <g key={a.place}>
                <circle cx={x} cy={y} r="5" fill="#a3213a" />
                <circle cx={x} cy={y} r="2" fill="#f6ecd9" />
                <text x={x} y={y - 9} textAnchor="middle" fontSize="10" fontFamily="Dancing Script, cursive" fill="#4a3626">{a.place}</text>
              </g>
            )
          })}
          <text x="170" y="140" fontSize="9" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fill="#8a7350">N ↑</text>
        </svg>
      </div>
      <Star size="6cqw" className="absolute twinkle" style={{ left: '8cqw', bottom: '14cqw' }} />
      <Star size="4cqw" className="absolute twinkle" style={{ right: '12cqw', bottom: '8cqw', ['--delay' as string]: '.8s' }} />
    </PageShell>
  )
}
