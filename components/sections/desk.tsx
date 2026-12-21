import type { CSSProperties } from "react"
import { Label } from "@/components/primitives"
import { site } from "@/lib/content/site"

export function Desk() {
  const { desk } = site
  return (
    <section className="section section--panel" id="desk" aria-labelledby="desk-heading">
      <div className="wrap">
        <div className="section-head section-head--wide reveal">
          <Label>{desk.label}</Label>
          <h2 className="h2" id="desk-heading">
            {desk.heading}
          </h2>
        </div>

        <div className="measure reveal" style={{ "--i": 1 } as CSSProperties}>
          {desk.paras.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>

        <div className="blocks" style={{ marginTop: "clamp(48px, 5vw, 72px)" }}>
          {desk.blocks.map((block, i) => (
            <div key={block.title} className="block reveal" style={{ "--i": i } as CSSProperties}>
              <h3 className="h3">{block.title}</h3>
              <p className="block__body">{block.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
