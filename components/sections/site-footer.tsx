import { site } from "@/lib/content/site"

export function SiteFooter() {
  const { footer } = site
  return (
    <footer className="site-foot pad">
      <div className="site-foot__row">
        <div className="site-foot__legal">
          <p className="pretty">{footer.legal}</p>
          <p className="pretty">{footer.office}</p>
        </div>
        <nav className="site-foot__nav" aria-label="Footer">
          {footer.links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="site-foot__rights">{footer.rights}</p>
    </footer>
  )
}
