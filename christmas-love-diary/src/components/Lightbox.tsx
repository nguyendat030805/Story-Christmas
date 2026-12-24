import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'

export interface LightboxItem { src: string; caption: string }

export function Lightbox({ item, onClose }: { item: LightboxItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return
    const on = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose} role="dialog" aria-modal="true" aria-label={item.caption}
        >
          <motion.img
            src={item.src} alt={item.caption}
            className="max-h-[80vh] max-w-full rounded-sm border-[10px] border-b-[44px] border-snow object-contain shadow-2xl"
            initial={{ scale: 0.88, rotate: -2 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
          />
          <p className="mt-4 font-script text-2xl text-gold-light">{item.caption}</p>
          <button type="button" onClick={onClose} className="absolute right-4 top-4 rounded-full border border-gold/60 px-4 py-1 text-sm tracking-widest text-gold-light hover:bg-white/10">ĐÓNG ✕</button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
