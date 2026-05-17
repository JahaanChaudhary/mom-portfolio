import { useInView } from '../hooks/useInView'
import { CheckCircle2 } from 'lucide-react'

const categories = [
  {
    label: 'Teaching & Pedagogy',
    skills: [
      'Early childhood engagement',
      'Behavioural guidance',
      'Storytelling & Rhymes',
      'Lesson planning',
      'Curriculum delivery',
      'Student assessment',
      'Differentiated instruction',
    ],
  },
  {
    label: 'Communication & Community',
    skills: [
      'Parent-teacher communication',
      'Community Management',
      'Public speaking',
      'Event coordination',
    ],
  },
  {
    label: 'Technology & Tools',
    skills: ['Google Classroom', 'MS Office Suite', 'Digital lesson delivery'],
  },
  {
    label: 'Languages',
    skills: ['English (Fluent)', 'Hindi (Fluent)', 'Marathi (Conversational)'],
  },
]

export default function Skills() {
  const { ref, inView } = useInView()

  return (
    <section
      id="skills"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-stone-50/80 dark:bg-forest-800/20"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(24px)' }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-600 dark:text-gold-400 mb-3 block">
            What I Bring
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 dark:text-cream-50">
            Core{' '}
            <em className="italic text-forest-600 dark:text-gold-300">Competencies</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((cat, ci) => (
            <div
              key={cat.label}
              className="bg-white dark:bg-forest-800/60 rounded-2xl p-8 border border-stone-100 dark:border-forest-700/40 hover:shadow-lg hover:shadow-neutral-100/60 dark:hover:shadow-black/20 transition-all duration-300"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(24px)',
                transition: `all 0.6s ease ${ci * 0.12}s`,
              }}
            >
              <h3 className="font-serif text-sm font-semibold text-forest-600 dark:text-gold-400 uppercase tracking-widest mb-5">
                {cat.label}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, si) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium bg-stone-50 dark:bg-forest-700/50 text-neutral-700 dark:text-cream-200/80 border border-stone-200 dark:border-forest-600/50 hover:bg-forest-500/8 hover:border-forest-300 dark:hover:border-forest-500/70 hover:text-forest-700 dark:hover:text-forest-300 transition-all duration-200 cursor-default"
                    style={{
                      opacity: inView ? 1 : 0,
                      transition: `opacity 0.4s ease ${0.2 + si * 0.05}s`,
                    }}
                  >
                    <CheckCircle2 size={13} className="text-forest-500 dark:text-gold-500 flex-shrink-0" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
