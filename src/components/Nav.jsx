import { NAV_LINKS } from '../data/portfolio'

export default function Nav({ scrolled, active }) {
  return (
    <nav id="topnav" className={scrolled ? 'scrolled' : ''} aria-label="Primary">
      <span className="brand">PARAG SHARMA</span>
      <ul>
        {NAV_LINKS.map((link) => (
          <li key={link.id}>
            <a href={link.href} className={active === link.id ? 'active' : ''}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
