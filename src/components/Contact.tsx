import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const { ref, inView } = useInView()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real deployment, connect to an email service here
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  const inputClass =
    'w-full px-5 py-3.5 rounded-xl bg-stone-50 dark:bg-forest-700/50 border border-stone-200 dark:border-forest-600/50 text-neutral-800 dark:text-cream-100 placeholder-neutral-400 dark:placeholder-cream-200/30 text-sm focus:outline-none focus:border-forest-500 dark:focus:border-gold-400 focus:ring-2 focus:ring-forest-500/10 dark:focus:ring-gold-400/10 transition-all duration-200'

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(24px)' }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-600 dark:text-gold-400 mb-3 block">
            Get in Touch
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 dark:text-cream-50">
            Let's Start a{' '}
            <em className="italic text-forest-600 dark:text-gold-300">Conversation</em>
          </h2>
          <p className="mt-4 text-neutral-500 dark:text-cream-200/50 max-w-md mx-auto">
            Whether you're a parent, school, or fellow educator — I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 xl:gap-16">
          {/* Info */}
          <div
            className="lg:col-span-2 space-y-6"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(-24px)',
              transition: 'all 0.7s ease 0.1s',
            }}
          >
            {[
              { icon: Mail, label: 'Email', value: 'ruchika@example.com', href: 'mailto:ruchika@example.com' },
              { icon: Phone, label: 'Phone / WhatsApp', value: '+91 98XXX XXXXX', href: 'https://wa.me/91XXXXXXXXXX' },
              { icon: MapPin, label: 'Location', value: 'Noida / Pune, India', href: '#' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-forest-800/60 border border-stone-100 dark:border-forest-700/40 hover:border-forest-300 dark:hover:border-forest-500/60 hover:shadow-lg hover:shadow-neutral-100/60 dark:hover:shadow-black/20 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-forest-500/8 dark:bg-forest-500/20 flex items-center justify-center group-hover:bg-forest-500/15 dark:group-hover:bg-forest-500/30 transition-colors flex-shrink-0">
                  <item.icon size={18} className="text-forest-600 dark:text-gold-400" />
                </div>
                <div>
                  <div className="text-xs font-medium text-neutral-400 dark:text-cream-200/40 uppercase tracking-wider mb-0.5">
                    {item.label}
                  </div>
                  <div className="text-sm font-medium text-neutral-700 dark:text-cream-100">
                    {item.value}
                  </div>
                </div>
              </a>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-3.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d] transition-colors shadow-lg shadow-green-400/20 hover:shadow-green-400/30"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Form */}
          <div
            className="lg:col-span-3"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(24px)',
              transition: 'all 0.7s ease 0.2s',
            }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white dark:bg-forest-800/60 rounded-3xl p-8 md:p-10 border border-stone-100 dark:border-forest-700/40 shadow-xl shadow-neutral-100/40 dark:shadow-black/20 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-500 dark:text-cream-200/50 mb-2 uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-500 dark:text-cream-200/50 mb-2 uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-500 dark:text-cream-200/50 mb-2 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Booking a session / General inquiry..."
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-500 dark:text-cream-200/50 mb-2 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your child's learning needs, age, and what you're looking for..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-forest-600 dark:bg-forest-500 text-white font-semibold text-sm flex items-center justify-center gap-2.5 hover:bg-forest-700 dark:hover:bg-forest-600 transition-all duration-300 hover:shadow-lg hover:shadow-forest-500/20 hover:-translate-y-0.5"
              >
                {sent ? (
                  <>
                    <CheckCircle size={17} className="text-green-300" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
