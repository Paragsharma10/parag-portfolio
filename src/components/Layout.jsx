import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { usePageChrome } from '../hooks/usePageChrome'
import { useReveal } from '../hooks/useReveal'
import ContactDock from './ContactDock'
import Nav from './Nav'
import Seo from './Seo'

export default function Layout() {
  const { progress, scrolled } = usePageChrome()
  const location = useLocation()

  useReveal(true, location.pathname)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <Seo />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="progress" style={{ width: `${progress}%` }} />
      <header className="site-header">
        <Nav scrolled={scrolled} />
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer>
        <div className="wrap footer-grid">
          <p>© 2026 Parag Sharma · Senior Software Engineer &amp; Technical Lead</p>
          <p>
            <Link to="/about/">About</Link> · <Link to="/experience/">Experience</Link> · <Link to="/projects/">Projects</Link>{' '}
            · <Link to="/skills/">Skills</Link> · <Link to="/services/">Services</Link> · <Link to="/contact/">Contact</Link>
          </p>
        </div>
      </footer>
      <ContactDock />
    </>
  )
}
