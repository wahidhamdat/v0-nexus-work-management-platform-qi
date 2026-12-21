import type { CSSProperties } from "react"
import { Label } from "@/components/primitives"
import { site } from "@/lib/content/site"

export function Fit() {
  const { fit } = site
  return (
    <section className="section" id="fit" aria-labelledby="fit-heading">
      <div className="wrap">
        <div className="section-head reveal">
          <Label>{fit.label}</Label>
          <h2 className="h2" id="fit-heading">
            {fit.heading}
          </h2>
        </div>

        <div className="columns">
          {fit.columns.map((column, i) => (
            <div key={column.title} className="column reveal" style={{ "--i": i } as CSSProperties}>
              <h3 className="h3 column__title">{column.title}</h3>
              <p className="column__body">{column.body}</p>
              <ul className="column__points">
                {column.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
