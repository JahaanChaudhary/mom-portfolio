import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Heart, MessageCircle } from 'lucide-react'

export default function Hero() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={ref}
      className="min-h-screen relative flex items-center overflow-hidden pt-20"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-forest-500/5 dark:bg-forest-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold-300/8 dark:bg-gold-400/5 rounded-full blur-3xl" />
        {/* Decorative line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-stone-200/50 dark:via-forest-700/30 to-transparent hidden xl:block" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div
              className="transition-all duration-700"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(32px)',
              }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-forest-500/30 dark:border-forest-400/30 bg-forest-500/5 dark:bg-forest-500/10 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-500 dark:bg-gold-400 animate-pulse" />
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-forest-600 dark:text-gold-300">
                  Educator & Mentor
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.08] mb-6 text-neutral-900 dark:text-cream-50">
                Nurturing
                <br />
                <em className="italic font-medium text-forest-600 dark:text-gold-300">Minds,</em>
                <br />
                Inspiring
                <br />
                <em className="italic font-medium text-forest-600 dark:text-gold-300">Futures.</em>
              </h1>

              {/* Name */}
              <p className="font-serif text-xl md:text-2xl text-neutral-500 dark:text-cream-200/70 mb-4 tracking-wide">
                — Ruchika Chaudhary
              </p>

              {/* Description */}
              <p className="text-base md:text-lg text-neutral-600 dark:text-cream-200/60 max-w-lg leading-relaxed mb-10">
                A warm, accomplished educator returning to teaching with a renewed passion.
                Blending years of child development understanding with a patient,
                story-driven approach to learning.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="px-7 py-3.5 bg-forest-600 dark:bg-forest-500 text-white font-medium rounded-full hover:bg-forest-700 dark:hover:bg-forest-600 transition-all duration-300 hover:shadow-lg hover:shadow-forest-500/20 hover:-translate-y-0.5 text-sm"
                >
                  Book a Session
                </a>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="px-7 py-3.5 border border-neutral-300 dark:border-forest-600 text-neutral-700 dark:text-cream-200 font-medium rounded-full hover:border-forest-500 dark:hover:border-gold-400 hover:text-forest-600 dark:hover:text-gold-300 transition-all duration-300 hover:-translate-y-0.5 text-sm"
                >
                  View My Journey
                </a>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12 pt-8 border-t border-stone-200 dark:border-forest-700/50">
                {[
                  { num: '10+', label: 'Years Experience' },
                  { num: '500+', label: 'Students Mentored' },
                  { num: '100%', label: 'Commitment' },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-serif text-2xl md:text-3xl font-bold text-forest-600 dark:text-gold-300">
                      {s.num}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-cream-200/50 mt-0.5 font-medium uppercase tracking-wider">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Photo */}
          <div
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'all 0.9s ease 0.3s',
            }}
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-[2.5rem] border-2 border-dashed border-forest-500/20 dark:border-forest-400/20 animate-[spin_40s_linear_infinite]" />

              {/* Main photo frame */}
              <div className="relative w-[300px] h-[400px] md:w-[360px] md:h-[480px] lg:w-[400px] lg:h-[520px] rounded-[2rem] overflow-hidden bg-gradient-to-br from-stone-200 to-stone-300 dark:from-forest-700 dark:to-forest-800 shadow-2xl shadow-neutral-300/50 dark:shadow-black/40">
                {/* Photo placeholder — replace src with actual image */}
                <img
                  src="/ruchika.jpeg"
                  alt="Ruchika Chaudhary"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    // Fallback to gradient placeholder if image not found
                    const target = e.currentTarget
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      const fallback = document.createElement('div')
                      fallback.className = 'w-full h-full flex flex-col items-center justify-center gap-4'
                      fallback.innerHTML = `
                        <div style="width:80px;height:80px;border-radius:50%;background:rgba(45,106,79,0.2);display:flex;align-items:center;justify-content:center;">
                          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(45,106,79,0.6)" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                        </div>
                        <p style="color:rgba(45,106,79,0.5);font-size:13px;text-align:center;padding:0 20px;">Add your photo as<br/><strong>public/ruchika.jpg</strong></p>
                      `
                      parent.appendChild(fallback)
                    }
                  }}
                />

                {/* Overlay gradient at bottom */}
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Floating card — commitment */}
              <div className="absolute -bottom-6 -left-8 bg-white dark:bg-forest-800 rounded-2xl shadow-xl shadow-neutral-200/60 dark:shadow-black/40 px-5 py-4 flex items-center gap-3 border border-stone-100 dark:border-forest-600/50">
                <button className="w-9 h-9 rounded-full bg-rose-50 dark:bg-rose-900/30 flex items-center justify-center flex-shrink-0">
                  <Heart size={16} className="text-rose-400 fill-rose-400" />
                </button>
                <div>
                  <div className="text-lg font-serif font-bold text-neutral-800 dark:text-cream-100 leading-none">
                    100%
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-cream-200/50 mt-0.5">
                    Commitment to Growth
                  </div>
                </div>
              </div>

              {/* Floating card — WhatsApp */}
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute -top-4 -right-4 w-12 h-12 bg-[#25D366] rounded-2xl shadow-lg shadow-green-400/30 flex items-center justify-center hover:scale-110 transition-transform"
                title="Chat on WhatsApp"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToAbout}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-400 dark:text-cream-200/30 hover:text-forest-500 dark:hover:text-gold-400 transition-colors animate-bounce"
          aria-label="Scroll down"
        >
          <span className="text-[10px] uppercase tracking-widest font-medium">Scroll</span>
          <ArrowDown size={14} />
        </button>
      </div>
    </section>
  )
}
