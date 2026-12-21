import type { CSSProperties } from "react"
import { Label } from "@/components/primitives"
import { site } from "@/lib/content/site"

export function Record() {
  const { record } = site
  return (
    <section className="section section--invert" id="record" aria-labelledby="record-heading">
      <div className="wrap">
        <div className="section-head section-head--wide reveal">
          <Label>{record.label}</Label>
          <h2 className="h2" id="record-heading">
            {record.heading}
          </h2>
          <p className="section-head__lede muted">{record.body}</p>
        </div>

        <div className="blocks">
          {record.blocks.map((block, i) => (
            <div key={block.title} className="block reveal" style={{ "--i": i } as CSSProperties}>
              <h3 className="h3">{block.title}</h3>
              <p className="block__body">{block.body}</p>
            </div>
          ))}
        </div>

        <p className="measure reveal" style={{ marginTop: "clamp(44px, 4.5vw, 64px)" }}>
          {record.close}
        </p>
      </div>
    </section>
  )
}
