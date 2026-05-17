import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Expertise from './components/Expertise'
import Achievements from './components/Achievements'
import Skills from './components/Skills'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="bg-cream-50 dark:bg-[#0f1a14] text-neutral-900 dark:text-cream-100 min-h-screen transition-colors duration-500">
        <Navbar dark={dark} setDark={setDark} />
        <main>
          <Hero />
          <About />
          <Expertise />
          <Achievements />
          <Skills />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
