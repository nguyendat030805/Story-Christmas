import { useAudio } from '../hooks/useAudio'

export function MusicToggle() {
  const { musicOn, toggleMusic, hasMusic } = useAudio()
  if (!hasMusic) return null
  return (
    <button
      type="button" onClick={toggleMusic} aria-pressed={musicOn}
      aria-label={musicOn ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
      className="fixed right-4 top-4 z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-rose/60 bg-[#2a1530]/70 text-blush backdrop-blur transition hover:bg-[#2a1530]"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" />
        {!musicOn && <path d="M3 3l18 18" stroke="#ff6f9c" />}
      </svg>
    </button>
  )
}
