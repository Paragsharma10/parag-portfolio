import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { NAV_LINKS } from '../data/portfolio'
import ResumeLink from './ResumeLink'

export default function Nav({ scrolled }) {
  const [open, setOpen] = useState(false)

  return (
    <nav id="topnav" className={`${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`} aria-label="Primary">
      <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
        PARAG SHARMA
      </NavLink>
      <ul id="primary-menu">
        {NAV_LINKS.map((link) => (
          <li key={link.id}>
            <NavLink to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          </li>
        ))}
        <li className="nav-resume-item">
          <ResumeLink className="nav-resume" onClick={() => setOpen(false)}>
            Resume
          </ResumeLink>
        </li>
      </ul>
      <ResumeLink className="nav-resume nav-resume-bar" onClick={() => setOpen(false)}>
        Resume
      </ResumeLink>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="primary-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="nav-toggle-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
    </nav>
  )
}
