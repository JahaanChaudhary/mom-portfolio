import { useInView } from '../hooks/useInView'
import { Award, GraduationCap, Star, Trophy } from 'lucide-react'

const achievements = [
  {
    icon: Award,
    title: 'TGT Educator',
    year: '2013–2014',
    org: 'D.S.R. Modern J.H. School, Noida',
    desc: 'Commended as an "able, hard working and dedicated teacher" — recognition that reflects consistent excellence in the classroom.',
    color: 'forest',
  },
  {
    icon: GraduationCap,
    title: 'B.Ed. First Division',
    year: '2012',
    org: 'Maharshi Dayanand University (MDU Rohtak)',
    desc: 'Completed Bachelor of Education with First Division, building a strong academic foundation in pedagogy and child psychology.',
    color: 'gold',
  },
  {
    icon: Trophy,
    title: 'Mrs. Noida 2004',
    year: '2004',
    org: 'Community Recognition Award',
    desc: 'Recognised for outstanding personality, poise, and confidence — attributes that continue to define her leadership style.',
    color: 'forest',
  },
  {
    icon: Star,
    title: 'First Runner-Up',
    year: '2004',
    org: 'Teej Queen Noida 2004',
    desc: 'Celebrated for cultural excellence, community engagement, and gracious representation of tradition and values.',
    color: 'gold',
  },
]

export default function Achievements() {
  const { ref, inView } = useInView(0.1)

  return (
    <section
      id="achievements"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-5xl mx-auto">
        <div
          className="text-center mb-20 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(24px)' }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-600 dark:text-gold-400 mb-3 block">
            Milestones
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 dark:text-cream-50">
            Achievements &{' '}
            <em className="italic text-forest-600 dark:text-gold-300">Milestones</em>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center vertical line — desktop */}
          <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-stone-200 dark:via-forest-700/50 to-transparent" />

          <div className="space-y-12 md:space-y-0">
            {achievements.map((a, i) => {
              const isLeft = i % 2 === 0
              const Icon = a.icon
              return (
                <div
                  key={a.title}
                  className={`md:grid md:grid-cols-2 md:gap-0 relative ${i > 0 ? 'md:-mt-2' : ''}`}
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : `translateY(32px)`,
                    transition: `all 0.65s ease ${i * 0.15}s`,
                  }}
                >
                  {/* Card */}
                  <div
                    className={`${isLeft ? 'md:col-start-1 md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12'}`}
                  >
                    <div className="bg-white dark:bg-forest-800/60 border border-stone-100 dark:border-forest-700/40 rounded-2xl p-6 hover:shadow-xl hover:shadow-neutral-100/70 dark:hover:shadow-black/30 hover:border-forest-200 dark:hover:border-forest-500/60 transition-all duration-300 group">
                      <div className={`flex items-start gap-4 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                        <div
                          className={`flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center ${
                            a.color === 'forest'
                              ? 'bg-forest-500/10 dark:bg-forest-500/20'
                              : 'bg-gold-300/15 dark:bg-gold-400/15'
                          }`}
                        >
                          <Icon
                            size={20}
                            className={
                              a.color === 'forest'
                                ? 'text-forest-600 dark:text-forest-400'
                                : 'text-gold-500 dark:text-gold-400'
                            }
                          />
                        </div>
                        <div className={`flex-1 ${isLeft ? 'md:text-right' : ''}`}>
                          <div className="flex items-center gap-3 mb-1 flex-wrap">
                            <h3 className="font-serif text-lg font-bold text-neutral-800 dark:text-cream-100">
                              {a.title}
                            </h3>
                            <span className="text-xs font-medium text-neutral-400 dark:text-cream-200/40 bg-stone-100 dark:bg-forest-700/50 px-2.5 py-0.5 rounded-full">
                              {a.year}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-forest-600 dark:text-gold-400 mb-2 uppercase tracking-wide">
                            {a.org}
                          </p>
                          <p className="text-sm text-neutral-500 dark:text-cream-200/50 leading-relaxed">
                            {a.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-forest-500 dark:border-gold-400 bg-cream-50 dark:bg-[#0f1a14] z-10 items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-forest-500 dark:bg-gold-400" />
                  </div>

                  {/* Empty column for right-aligned items */}
                  {isLeft && <div className="hidden md:block md:col-start-2" />}
                  {!isLeft && <div className="hidden md:block md:col-start-1 md:row-start-1" />}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
