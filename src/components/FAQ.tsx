import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'What age groups do you teach?',
    a: 'I specialise in early childhood through upper primary — typically ages 3 to 12. My methods are tailored to each developmental stage, from play-based learning for young children to structured academic support for older students.',
  },
  {
    q: 'Do you offer one-on-one tutoring sessions?',
    a: 'Yes! I offer personalised one-on-one sessions designed around your child\'s specific learning needs, pace, and interests. These are ideal for students who benefit from individual attention and customised lesson planning.',
  },
  {
    q: 'What subjects do you cover?',
    a: 'My core strength is Social Studies and History at the TGT level, along with early childhood literacy, numeracy, and holistic development. I also incorporate storytelling, rhymes, and creative learning across subjects.',
  },
  {
    q: 'How do you handle different learning styles?',
    a: 'I use differentiated instruction — visual aids, stories, hands-on activities, and verbal discussion — to ensure every child engages effectively regardless of their dominant learning style.',
  },
  {
    q: 'How do you keep parents involved?',
    a: 'Regular progress updates, open communication channels, and collaborative goal-setting ensure parents are always informed and involved. I believe the home-school connection is essential for a child\'s growth.',
  },
  {
    q: 'How do I book a session?',
    a: 'Simply reach out via the contact form below or WhatsApp. I\'ll schedule a brief introductory call to understand your child\'s needs and find the best approach together.',
  },
]

export default function FAQ() {
  const { ref, inView } = useInView()
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section
      id="faq"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-stone-50/80 dark:bg-forest-800/20"
    >
      <div className="max-w-3xl mx-auto">
        <div
          className="text-center mb-14 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(24px)' }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-600 dark:text-gold-400 mb-3 block">
            Questions
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 dark:text-cream-50">
            Frequently{' '}
            <em className="italic text-forest-600 dark:text-gold-300">Asked</em>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white dark:bg-forest-800/60 rounded-2xl border border-stone-100 dark:border-forest-700/40 overflow-hidden hover:border-forest-200 dark:hover:border-forest-600/60 transition-colors"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: `all 0.5s ease ${i * 0.08}s`,
              }}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-neutral-800 dark:text-cream-100 text-sm md:text-base">
                  {faq.q}
                </span>
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-forest-500/10 dark:bg-forest-500/20 flex items-center justify-center text-forest-600 dark:text-gold-400 transition-transform duration-300">
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>

              <div
                className="overflow-hidden transition-all duration-400 ease-in-out"
                style={{ maxHeight: open === i ? '200px' : '0px' }}
              >
                <p className="px-7 pb-6 text-sm text-neutral-500 dark:text-cream-200/50 leading-relaxed border-t border-stone-100 dark:border-forest-700/40 pt-4">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
