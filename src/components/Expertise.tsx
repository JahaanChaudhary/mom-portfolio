import { useInView } from '../hooks/useInView'

const areas = [
  {
    num: '01',
    title: 'Early Childhood Education',
    desc: 'Specialised in nurturing children from pre-school through primary years, using play-based and enquiry-led methodologies.',
    tags: ['Ages 3–12', 'Play-based', 'Holistic Development'],
  },
  {
    num: '02',
    title: 'Social Studies & History',
    desc: 'Bringing the past alive through storytelling, connecting historical events to children\'s daily lives and moral understanding.',
    tags: ['TGT Level', 'Storytelling', 'Critical Thinking'],
  },
  {
    num: '03',
    title: 'Behavioural Guidance',
    desc: 'Creating safe, emotionally intelligent learning environments where children develop confidence, empathy, and self-regulation.',
    tags: ['SEL', 'Conflict Resolution', 'Positive Discipline'],
  },
  {
    num: '04',
    title: 'Curriculum Design',
    desc: 'Crafting engaging lesson plans aligned with national standards, incorporating modern tools and cross-subject integration.',
    tags: ['Lesson Planning', 'Google Classroom', 'Differentiated Learning'],
  },
]

export default function Expertise() {
  const { ref, inView } = useInView()

  return (
    <section
      id="expertise"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-stone-50/80 dark:bg-forest-800/20"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(24px)' }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-600 dark:text-gold-400 mb-3 block">
            Areas of Expertise
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 dark:text-cream-50">
            Where I{' '}
            <em className="italic text-forest-600 dark:text-gold-300">Excel</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {areas.map((a, i) => (
            <div
              key={a.num}
              className="p-8 rounded-2xl bg-white dark:bg-forest-800/60 border border-stone-100 dark:border-forest-700/40 hover:border-forest-300 dark:hover:border-forest-500/60 hover:shadow-xl hover:shadow-neutral-100/60 dark:hover:shadow-black/30 transition-all duration-400 group cursor-default"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(32px)',
                transition: `all 0.65s ease ${i * 0.1}s`,
              }}
            >
              <div className="font-serif text-5xl font-bold text-stone-100 dark:text-forest-700/60 mb-4 group-hover:text-forest-100 dark:group-hover:text-forest-600/80 transition-colors select-none">
                {a.num}
              </div>
              <h3 className="font-serif text-xl font-bold text-neutral-800 dark:text-cream-100 mb-3">
                {a.title}
              </h3>
              <p className="text-sm text-neutral-500 dark:text-cream-200/50 leading-relaxed mb-5">
                {a.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {a.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-forest-500/8 dark:bg-forest-500/20 text-forest-700 dark:text-forest-300 border border-forest-200/50 dark:border-forest-600/30"
                  >
                    {tag}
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
