import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'

const links = ['Home', 'About', 'Expertise', 'Achievements', 'Skills', 'Testimonials', 'FAQ', 'Contact']

interface NavbarProps {
  dark: boolean
  setDark: (v: boolean) => void
}

export default function Navbar({ dark, setDark }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (section: string) => {
    setMobileOpen(false)
    const el = document.getElementById(section.toLowerCase())
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream-50/90 dark:bg-[#0f1a14]/90 backdrop-blur-md shadow-sm border-b border-stone-200/60 dark:border-forest-700/40'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-forest-600 dark:text-gold-300 hover:opacity-80 transition-opacity"
          >
            RC.
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {links.map((link) => (
              <button
                key={link}
                onClick={() => handleNav(link)}
                className="text-sm font-medium text-neutral-600 dark:text-cream-200 hover:text-forest-600 dark:hover:text-gold-300 transition-colors relative group"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-forest-500 dark:bg-gold-400 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
            <button
              onClick={() => setDark(!dark)}
              className="ml-2 p-2 rounded-full border border-stone-200 dark:border-forest-600 text-neutral-600 dark:text-cream-200 hover:bg-stone-100 dark:hover:bg-forest-700 transition-all"
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* Mobile */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-full border border-stone-200 dark:border-forest-600 text-neutral-600 dark:text-cream-200"
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-neutral-700 dark:text-cream-200"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-cream-50 dark:bg-[#0f1a14] flex flex-col items-center justify-center gap-8 transition-all duration-400 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {links.map((link, i) => (
          <button
            key={link}
            onClick={() => handleNav(link)}
            className="font-serif text-3xl font-medium text-neutral-800 dark:text-cream-100 hover:text-forest-600 dark:hover:text-gold-300 transition-colors"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            {link}
          </button>
        ))}
      </div>
    </>
  )
}
