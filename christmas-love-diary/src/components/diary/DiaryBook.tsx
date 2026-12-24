import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { PageFlip } from 'page-flip'
import { useAudio } from '../../hooks/useAudio'
import { Lightbox, type LightboxItem } from '../Lightbox'
import { BackCover, Dedication, FrontCover } from './pages/CoverPages'
import { FirstChapterPhoto, FirstChapterStory } from './pages/FirstChapterPages'
import { MemoriesA, MemoriesB } from './pages/MemoriesPages'
import { AdventurePhotos, AdventureTicket } from './pages/AdventuresPages'
import { LittleThings } from './pages/LittleThingsPage'
import { SpecialMoments } from './pages/SpecialMomentsPage'
import { ChristmasPage } from './pages/ChristmasPage'
import { FinalLetterPage, FinalSignaturePage } from './pages/FinalPages'

interface PageDef { key: string; hard?: boolean; node: ReactNode }

/**
 * Cuốn nhật ký 3D. Các thẻ trang được tạo thủ công (ngoài sự quản lý của React) và nội dung
 * được render vào đó bằng portal, vì page-flip di chuyển các phần tử DOM của trang.
 */
export function DiaryBook() {
  const hostRef = useRef<HTMLDivElement>(null)
  const flipRef = useRef<PageFlip | null>(null)
  const [pageEls, setPageEls] = useState<HTMLElement[]>([])
  const [current, setCurrent] = useState(0)
  const [ready, setReady] = useState(false)
  const [shift, setShift] = useState(0)
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null)
  const { playFlip, flipSoundOn, toggleFlipSound } = useAudio()
  const playRef = useRef(playFlip)
  playRef.current = playFlip

  const open = useCallback((src: string, caption: string) => setLightbox({ src, caption }), [])

  const pages = useMemo<PageDef[]>(() => [
    { key: 'cover', hard: true, node: <FrontCover /> },
    { key: 'dedication', node: <Dedication /> },
    { key: 'first-photo', node: <FirstChapterPhoto onOpen={open} /> },
    { key: 'first-story', node: <FirstChapterStory /> },
    { key: 'memories-a', node: <MemoriesA onOpen={open} /> },
    { key: 'memories-b', node: <MemoriesB onOpen={open} /> },
    { key: 'adventure-photos', node: <AdventurePhotos onOpen={open} /> },
    { key: 'adventure-ticket', node: <AdventureTicket /> },
    { key: 'little-things', node: <LittleThings /> },
    { key: 'special', node: <SpecialMoments onOpen={open} /> },
    { key: 'christmas', node: <ChristmasPage onOpen={open} /> },
    { key: 'final-letter', node: <FinalLetterPage /> },
    { key: 'final-signature', node: <FinalSignaturePage /> },
    { key: 'back', hard: true, node: <BackCover /> },
  ], [open])

  const total = pages.length

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const block = document.createElement('div')
    block.style.width = '100%'
    block.style.height = '100%'
    host.appendChild(block)

    const els = pages.map((p) => {
      const el = document.createElement('div')
      el.className = 'diary-page'
      if (p.hard) el.setAttribute('data-density', 'hard')
      return el
    })

    const flip = new PageFlip(block, {
      width: 420, height: 590, size: 'stretch',
      minWidth: 220, maxWidth: 560, minHeight: 340, maxHeight: 790,
      showCover: true, drawShadow: true, maxShadowOpacity: 0.55,
      flippingTime: 900, usePortrait: true, mobileScrollSupport: true,
      swipeDistance: 24, showPageCorners: true, autoSize: true,
    })
    flip.loadFromHTML(els)

    // Khi sách đóng (bìa trước/sau) trên desktop, dịch sách để bìa nằm giữa màn hình
    const recenter = () => {
      const idx = flip.getCurrentPageIndex()
      const w = els[0].offsetWidth
      if (flip.getOrientation() !== 'landscape' || !w) return setShift(0)
      setShift(idx === 0 ? -w / 2 : idx >= els.length - 1 ? w / 2 : 0)
    }
    flip.on('flip', (e) => { setCurrent(e.data as number); recenter() })
    flip.on('changeOrientation', recenter)
    flip.on('update', recenter)
    window.addEventListener('resize', recenter)
    requestAnimationFrame(recenter)
    setTimeout(recenter, 400)
    let wasFlipping = false
    flip.on('changeState', (e) => {
      if (e.data === 'flipping') { wasFlipping = true; playRef.current() }
      else if (e.data === 'read' && wasFlipping) { wasFlipping = false; playRef.current(true) }
    })
    flipRef.current = flip
    setPageEls(els)
    setReady(true)

    return () => {
      window.removeEventListener('resize', recenter)
      try { flip.destroy() } catch { /* đã được gỡ */ }
      flipRef.current = null
      setPageEls([])
      setReady(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const next = useCallback(() => flipRef.current?.flipNext(), [])
  const prev = useCallback(() => flipRef.current?.flipPrev(), [])

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (lightbox) return
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [next, prev, lightbox])

  const atStart = current === 0
  const atEnd = current >= total - 1

  return (
    <div className="relative mx-auto w-full max-w-[1180px]">
      <div className="relative mx-auto flex w-full items-center justify-center" style={{ height: 'min(74svh, 780px)', minHeight: 400 }}>
        {/* bóng đổ dưới cuốn sách */}
        <div className="pointer-events-none absolute bottom-[2%] left-1/2 h-8 w-[70%] -translate-x-1/2 rounded-[50%] bg-black/55 blur-2xl" aria-hidden />
        <div ref={hostRef} className="relative h-full w-full" style={{ transform: `translateX(${shift}px)`, transition: 'transform .9s cubic-bezier(.65,0,.35,1)' }} aria-label="Cuốn nhật ký tình yêu" />
        {ready && pageEls.map((el, i) => createPortal(pages[i].node, el, pages[i].key))}
      </div>

      <div className="relative z-20 mt-5 flex items-center justify-center gap-4 text-blush">
        <button type="button" onClick={prev} disabled={atStart} className="rounded-full border border-rose/50 px-4 py-2 text-xs tracking-widest md:px-5 md:text-sm transition hover:bg-rose/10 disabled:opacity-30" aria-label="Trang trước">← TRƯỚC</button>
        <span className="min-w-[84px] text-center font-serif text-sm italic opacity-80">{atStart ? 'Bìa' : atEnd ? 'Bìa sau' : `Trang ${current}/${total - 2}`}</span>
        <button type="button" onClick={next} disabled={atEnd} className="rounded-full border border-rose/50 px-4 py-2 text-xs tracking-widest md:px-5 md:text-sm transition hover:bg-rose/10 disabled:opacity-30" aria-label="Trang sau">SAU →</button>
      </div>
      <div className="relative z-20 mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-2 text-center text-xs text-cream/70">
        <span>Vuốt ngang hoặc kéo góc trang để lật</span>
        <button type="button" onClick={toggleFlipSound} className="underline-offset-4 hover:underline" aria-pressed={flipSoundOn}>
          🔊 Tiếng lật giấy: {flipSoundOn ? 'bật' : 'tắt'}
        </button>
      </div>

      <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  )
}
