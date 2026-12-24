import { lazy, useCallback } from 'react'
import { AudioProvider } from './hooks/useAudio'
import { NightBackdrop } from './components/NightBackdrop'
import { MusicToggle } from './components/MusicToggle'
import { LazyMount } from './components/LazyMount'
import { CursorSparkle } from './animations/CursorSparkle'
import { SantaSleigh } from './animations/SantaSleigh'
import { HeroSection } from './sections/HeroSection'

// Mỗi phần là một chunk riêng, chỉ tải khi cuộn tới
const DiarySection = lazy(() => import('./sections/DiarySection').then((m) => ({ default: m.DiarySection })))
const CounterSection = lazy(() => import('./sections/CounterSection').then((m) => ({ default: m.CounterSection })))
const GiftSection = lazy(() => import('./sections/GiftSection').then((m) => ({ default: m.GiftSection })))
const LetterSection = lazy(() => import('./sections/LetterSection').then((m) => ({ default: m.LetterSection })))
const FinaleSection = lazy(() => import('./sections/FinaleSection').then((m) => ({ default: m.FinaleSection })))

export default function App() {
  const replay = useCallback(() => window.scrollTo({ top: 0, behavior: 'smooth' }), [])

  return (
    <AudioProvider>
      <NightBackdrop />
      <CursorSparkle />
      <MusicToggle />
      <SantaSleigh top="14%" delay={3} duration={32} />
      <SantaSleigh top="62%" scale={0.6} back delay={19} duration={38} />
      <main>
        <HeroSection />
        <LazyMount id="diary" minHeight="90svh" margin="-80px"><DiarySection /></LazyMount>
        <LazyMount id="counter-wrap" minHeight="80svh"><CounterSection /></LazyMount>
        <LazyMount id="gift-wrap"><GiftSection /></LazyMount>
        <LazyMount id="letter-wrap"><LetterSection /></LazyMount>
        <LazyMount id="finale-wrap"><FinaleSection onReplay={replay} /></LazyMount>
      </main>
    </AudioProvider>
  )
}
