import { site } from "@/lib/content/site"

export function SiteHeader() {
  return (
    <header className="site-head pad">
      <div className="site-head__row">
        <a className="wordmark" href="#top">
          {site.brand}
        </a>
        <a className="btn" href={site.mailto}>
          {site.cta}
        </a>
      </div>
    </header>
  )
}
