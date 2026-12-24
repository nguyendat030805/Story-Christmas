import { Reveal } from '../animations/Reveal'
import { DiaryBook } from '../components/diary/DiaryBook'

export function DiarySection() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-2 py-16 md:px-8 md:py-20">
      <Reveal className="mb-6 text-center md:mb-8">
        <p className="font-serif text-[0.7rem] tracking-[.5em] text-blush/90 md:text-xs">NHẬT KÝ CỦA CHÚNG MÌNH</p>
        <h2 className="gold-text font-title mt-1 text-[clamp(2.6rem,9vw,4.6rem)] leading-tight">Our Christmas Love Diary</h2>
      </Reveal>
      <div className="w-full"><DiaryBook /></div>
    </section>
  )
}
