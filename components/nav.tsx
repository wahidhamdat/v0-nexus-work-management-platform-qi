import { Arrow } from "@/components/primitives"
import { site } from "@/lib/content/site"

export function Nav() {
  const { nav } = site
  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <a className="nav__brand" href="#top">
          <span className="nav__mark" aria-hidden="true" />
          {site.brand}
        </a>

        <nav className="nav__links" aria-label="Sections">
          {nav.links.map((link) => (
            <a key={link.href} className="nav__link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__end">
          <button className="nav__icon" type="button" id="theme-toggle" aria-label={nav.theme}>
            <svg className="icon icon--moon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M16.5 12.4A7 7 0 0 1 7.6 3.5a7 7 0 1 0 8.9 8.9Z" strokeLinejoin="round" />
            </svg>
            <svg className="icon icon--sun" viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="10" cy="10" r="3.6" />
              <path d="M10 1.5v2M10 16.5v2M18.5 10h-2M3.5 10h-2M16 4l-1.4 1.4M5.4 14.6 4 16M16 16l-1.4-1.4M5.4 5.4 4 4" strokeLinecap="round" />
            </svg>
          </button>

          <button
            className="nav__toggle"
            type="button"
            aria-expanded="false"
            aria-controls="nav-panel"
          >
            {nav.menu}
          </button>

          <a className="btn btn--seal btn--sm" href={nav.cta.href} target="_blank" rel="noopener noreferrer">
            {nav.cta.label}
            <Arrow />
          </a>
        </div>
      </div>

      <div className="nav__panel" id="nav-panel" hidden>
        <div className="wrap">
          <ul>
            {nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
          <div className="nav__panel__actions">
            <a className="btn btn--seal" href={nav.cta.href} target="_blank" rel="noopener noreferrer">
              {nav.cta.label}
              <Arrow />
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
