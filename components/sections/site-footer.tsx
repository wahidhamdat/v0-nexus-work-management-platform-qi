import { site } from "@/lib/content/site"

export function SiteFooter() {
  const { footer } = site
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__row">
          <span className="nav__brand" aria-hidden="true">
            <span className="nav__mark" />
            {site.brand}
          </span>
          <span className="meta">{footer.address}</span>
          <span className="meta">
            <a className="link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </span>
        </div>
        <div className="footer__row">
          <span className="meta">{footer.legal}</span>
          <span className="meta">{footer.rights}</span>
        </div>
      </div>
    </footer>
  )
}
