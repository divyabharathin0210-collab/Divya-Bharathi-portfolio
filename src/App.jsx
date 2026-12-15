import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Cursor from './components/Cursor'
import BackToTop from './components/BackToTop'
import { EDUCATION, EXPERIENCE, PROFILE } from './data'

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])
  return (
    <>
      <div className="bg-glow" aria-hidden="true"><i /><i /></div>
      <Cursor />
      <Navbar theme={theme} toggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Timeline id="education" index={3} title="Education" items={EDUCATION} />
        <Timeline id="experience" index={4} title="Training & Internship" items={EXPERIENCE} />
        <Projects />
        <Contact />
      </main>
      <footer className="footer muted">© {new Date().getFullYear()} {PROFILE.name}. Built with React & Vite.</footer>
      <BackToTop />
    </>
  )
}
