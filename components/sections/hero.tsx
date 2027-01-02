import { HeroMotion } from "@/components/hero-motion"
import { site } from "@/lib/content/site"

export function Hero() {
  const { hero } = site
  return (
    <HeroMotion>
      <div className="pad">
        <h1 className="hero__title">{hero.title}</h1>
        <div className="hero__row">
          <p className="hero__lede">{hero.lede}</p>
          <div className="hero__actions">
            <a className="btn btn--lg" href={site.mailto}>
              {site.cta}
            </a>
            <a className="link-u" href={hero.secondary.href}>
              {hero.secondary.label}
            </a>
          </div>
        </div>
      </div>
    </HeroMotion>
  )
}
