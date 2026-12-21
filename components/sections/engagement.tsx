import type { CSSProperties } from "react"
import { Arrow } from "@/components/primitives"
import { Label } from "@/components/primitives"
import { site } from "@/lib/content/site"

export function Engagement() {
  const { engagement } = site
  return (
    <section className="section" id="engagement" aria-labelledby="engagement-heading">
      <div className="wrap">
        <div className="section-head reveal">
          <Label>{engagement.label}</Label>
          <h2 className="h2" id="engagement-heading">
            {engagement.heading}
          </h2>
        </div>

        <div className="columns">
          {engagement.options.map((option, i) => (
            <div key={option.kind} className="column reveal" style={{ "--i": i } as CSSProperties}>
              <p className="meta column__kind">{option.kind}</p>
              <h3 className="h3 column__title">{option.title}</h3>
              <p className="column__body">{option.body}</p>
              <p className="column__cta">
                <a
                  className={`btn ${i === 0 ? "btn--seal" : "btn--ghost"}`}
                  href={option.cta.href}
                  {...(option.cta.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {option.cta.label}
                  {i === 0 ? <Arrow /> : null}
                </a>
              </p>
            </div>
          ))}
        </div>

        <dl className="terms reveal">
          {engagement.terms.map((term) => (
            <div key={term.term} className="terms__row">
              <dt className="meta">{term.term}</dt>
              <dd className="terms__detail">{term.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
