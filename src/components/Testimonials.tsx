import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    quote:
      "Ruchika ma'am has a way of making every child feel seen. Her storytelling approach to history made my son actually look forward to social studies.",
    name: 'Priya S.',
    role: 'Parent of 5th Grader',
    initials: 'PS',
  },
  {
    quote:
      "What struck me most was her patience. She never made my daughter feel left behind — always found a new way to explain until the concept clicked.",
    name: 'Anand Mehra',
    role: 'Parent of 3rd Grader',
    initials: 'AM',
  },
  {
    quote:
      "Ruchika brings such a warm energy to learning. My child started reading for pleasure after just one term with her — that says everything.",
    name: 'Sunita Kapoor',
    role: 'Parent of 2nd Grader',
    initials: 'SK',
  },
  {
    quote:
      "Her structured lesson plans and clear communication with parents made all the difference. Truly a dedicated, professional educator.",
    name: 'Rajiv Bhatia',
    role: 'School Principal (Retired)',
    initials: 'RB',
  },
]

export default function Testimonials() {
  const { ref, inView } = useInView()
  const [idx, setIdx] = useState(0)

  const prev = () => setIdx((i) => (i === 0 ? testimonials.length - 1 : i - 1))
  const next = () => setIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1))

  const t = testimonials[idx]

  return (
    <section
      id="testimonials"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20 relative overflow-hidden"
    >
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-forest-500/4 dark:bg-forest-500/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative">
        <div
          className="text-center mb-14 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(24px)' }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-600 dark:text-gold-400 mb-3 block">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 dark:text-cream-50">
            Words of{' '}
            <em className="italic text-forest-600 dark:text-gold-300">Trust</em>
          </h2>
        </div>

        <div
          className="transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(32px)' }}
        >
          {/* Card */}
          <div className="bg-white dark:bg-forest-800/60 rounded-3xl p-10 md:p-14 border border-stone-100 dark:border-forest-700/40 shadow-xl shadow-neutral-100/50 dark:shadow-black/20 text-center relative">
            {/* Quote icon */}
            <div className="absolute top-8 left-10">
              <Quote size={36} className="text-forest-200 dark:text-forest-700 fill-forest-100 dark:fill-forest-800" />
            </div>

            <blockquote className="font-serif text-xl md:text-2xl italic text-neutral-700 dark:text-cream-100/90 leading-relaxed mb-8 relative z-10">
              "{t.quote}"
            </blockquote>

            {/* Avatar */}
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-forest-500/15 dark:bg-forest-500/25 flex items-center justify-center font-serif font-bold text-forest-700 dark:text-gold-300 text-sm">
                {t.initials}
              </div>
              <div className="text-left">
                <div className="font-semibold text-neutral-800 dark:text-cream-100 text-sm">
                  {t.name}
                </div>
                <div className="text-xs text-neutral-400 dark:text-cream-200/40">
                  {t.role}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-stone-200 dark:border-forest-600 flex items-center justify-center text-neutral-500 dark:text-cream-200/50 hover:border-forest-500 hover:text-forest-600 dark:hover:border-gold-400 dark:hover:text-gold-400 transition-all"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === idx
                      ? 'w-6 h-2 bg-forest-600 dark:bg-gold-400'
                      : 'w-2 h-2 bg-stone-300 dark:bg-forest-600 hover:bg-forest-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-stone-200 dark:border-forest-600 flex items-center justify-center text-neutral-500 dark:text-cream-200/50 hover:border-forest-500 hover:text-forest-600 dark:hover:border-gold-400 dark:hover:text-gold-400 transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
