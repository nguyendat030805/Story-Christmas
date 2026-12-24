import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { AudioProvider } from './hooks/useAudio'
import { NightBackdrop } from './components/NightBackdrop'
import { MusicToggle } from './components/MusicToggle'
import { CursorSparkle } from './animations/CursorSparkle'
import { WelcomeSection } from './sections/WelcomeSection'
import { CounterSection } from './sections/CounterSection'
import { DiarySection } from './sections/DiarySection'
import { GiftSection } from './sections/GiftSection'
import { LetterSection } from './sections/LetterSection'
import { FinaleSection } from './sections/FinaleSection'

export default function App() {
  const [started, setStarted] = useState(false)
  const [round, setRound] = useState(0)

  const replay = useCallback(() => {
    window.scrollTo({ top: 0 })
    setStarted(false)
    setRound((r) => r + 1) // làm mới các section để chạy lại hiệu ứng
  }, [])

  return (
    <AudioProvider>
      <NightBackdrop />
      <CursorSparkle />
      <MusicToggle />
      <AnimatePresence>
        {!started && <WelcomeSection key={`welcome-${round}`} onStart={() => setStarted(true)} />}
      </AnimatePresence>
      {started && (
        <motion.main className="relative z-10" style={{ isolation: 'isolate' }} key={round} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: 'easeOut' }}>
          <CounterSection />
          <DiarySection />
          <GiftSection />
          <LetterSection />
          <FinaleSection onReplay={replay} />
        </motion.main>
      )}
    </AudioProvider>
  )
}
