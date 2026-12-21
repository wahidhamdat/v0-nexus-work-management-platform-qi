import type { CSSProperties } from "react"
import { Label } from "@/components/primitives"
import { site } from "@/lib/content/site"

export function Method() {
  const { method } = site
  return (
    <section className="section section--panel" id="method" aria-labelledby="method-heading">
      <div className="wrap">
        <div className="section-head reveal">
          <Label>{method.label}</Label>
          <h2 className="h2" id="method-heading">
            {method.heading}
          </h2>
        </div>

        <ol className="steps">
          {method.steps.map((step, i) => (
            <li key={step.num} className="step reveal" style={{ "--i": i } as CSSProperties}>
              <p className="meta step__num">{step.num}</p>
              <h3 className="h3 step__title">{step.title}</h3>
              <p className="step__body">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
