import { useCallback, useState } from 'react'
import About from './components/About'
import Approach from './components/Approach'
import Contact from './components/Contact'
import ContactDock from './components/ContactDock'
import Education from './components/Education'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Testimonials from './components/Testimonials'
import { usePageChrome } from './hooks/usePageChrome'
import { useReveal } from './hooks/useReveal'

const CONTACT_YEAR = 2026

export default function App() {
  const [ready, setReady] = useState(false)
  const { progress, scrolled, active } = usePageChrome()
  const handleLoaderDone = useCallback(() => setReady(true), [])

  useReveal(ready)

  return (
    <>
      <Loader onDone={handleLoaderDone} />
      <div id="progress" style={{ width: `${progress}%` }} />
      <Nav scrolled={scrolled} active={active} />
      <Hero />
      <About />
      <Approach />
      <Experience />
      <Skills />
      <Projects />
      <Testimonials />
      <Education />
      <Contact />
      <footer>
        © {CONTACT_YEAR} Parag Sharma · Crafted with care
      </footer>
      <ContactDock />
    </>
  )
}
