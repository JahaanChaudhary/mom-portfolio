import { useInView } from '../hooks/useInView'
import { BookOpen, Heart, Users } from 'lucide-react'

const pillars = [
  {
    icon: BookOpen,
    title: 'Story-Driven Learning',
    desc: 'Making complex concepts memorable through narrative, rhymes, and contextual storytelling that resonates with young minds.',
  },
  {
    icon: Heart,
    title: 'Child-Centred Approach',
    desc: 'Every child learns differently. Tailored methods ensure each student feels seen, heard, and genuinely understood.',
  },
  {
    icon: Users,
    title: 'Family Partnership',
    desc: 'Strong parent-teacher bonds are foundational. Open communication builds the trust that helps children truly thrive.',
  },
]

export default function About() {
  const { ref, inView } = useInView()

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20 relative overflow-hidden"
    >
      {/* BG accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-forest-500/4 dark:bg-forest-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          {/* Left text */}
          <div
            className="transition-all duration-700"
            style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px)' }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-600 dark:text-gold-400 mb-4 block">
              About Me
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-neutral-900 dark:text-cream-50 leading-tight">
              A Teacher Who{' '}
              <em className="italic text-forest-600 dark:text-gold-300">Never Stopped</em>{' '}
              Learning
            </h2>
            <div className="space-y-4 text-neutral-600 dark:text-cream-200/70 leading-relaxed">
              <p>
                With a B.Ed. in First Division and years of hands-on experience as a TGT educator,
                I bring both academic rigour and genuine warmth to every classroom. My journey in
                education has been shaped by deep curiosity about how children develop and learn.
              </p>
              <p>
                Having earned recognition as <strong className="text-neutral-800 dark:text-cream-100 font-medium">"an able, hard-working and dedicated teacher"</strong>,
                I returned to teaching with fresh perspective — blending modern pedagogical methods
                with timeless values of patience, empathy, and encouragement.
              </p>
              <p>
                Beyond the classroom, I've been deeply involved in community leadership and
                mentoring, understanding that education extends far beyond textbooks.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-stone-200 dark:bg-forest-700/50" />
              <span className="font-serif text-sm italic text-neutral-400 dark:text-cream-200/40">
                "Every child is a story waiting to be told."
              </span>
              <div className="h-px flex-1 bg-stone-200 dark:bg-forest-700/50" />
            </div>
          </div>

          {/* Right pillars */}
          <div className="space-y-5">
            {pillars.map((p, i) => (
              <div
                key={p.title}
                className="flex gap-5 p-6 rounded-2xl bg-white dark:bg-forest-800/50 border border-stone-100 dark:border-forest-700/40 hover:border-forest-200 dark:hover:border-forest-500/50 hover:shadow-lg hover:shadow-neutral-100/80 dark:hover:shadow-black/20 transition-all duration-300 group"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateX(30px)',
                  transition: `all 0.6s ease ${0.15 + i * 0.12}s`,
                }}
              >
                <div className="w-11 h-11 rounded-xl bg-forest-500/10 dark:bg-forest-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-forest-500/20 dark:group-hover:bg-forest-500/30 transition-colors">
                  <p.icon size={20} className="text-forest-600 dark:text-gold-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-800 dark:text-cream-100 mb-1.5">
                    {p.title}
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-cream-200/50 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
