import type { CSSProperties } from "react"
import { Arrow } from "@/components/primitives"
import { site } from "@/lib/content/site"

export function Hero() {
  const { hero } = site
  return (
    <section className="section hero" id="top">
      <div className="wrap">
        <p className="meta hero__eyebrow reveal">{hero.eyebrow}</p>

        <h1 className="h1 reveal" style={{ "--i": 1 } as CSSProperties}>
          {hero.headline.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>

        <p className="lede hero__lede reveal" style={{ "--i": 2 } as CSSProperties}>
          {hero.lede}
        </p>

        <div className="hero__actions reveal" style={{ "--i": 3 } as CSSProperties}>
          {hero.ctas.map((cta, i) => (
            <a
              key={cta.href}
              className={`btn ${i === 0 ? "btn--seal" : "btn--ghost"}`}
              href={cta.href}
              {...(cta.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {cta.label}
              {i === 0 ? <Arrow /> : null}
            </a>
          ))}
        </div>

        <ul className="strip reveal">
          {hero.strip.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
