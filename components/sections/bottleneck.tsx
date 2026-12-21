import type { CSSProperties } from "react"
import { Label } from "@/components/primitives"
import { site } from "@/lib/content/site"

export function Bottleneck() {
  const { bottleneck } = site
  return (
    <section className="section" id="bottleneck" aria-labelledby="bottleneck-heading">
      <div className="wrap">
        <div className="section-head section-head--wide reveal">
          <Label>{bottleneck.label}</Label>
          <h2 className="h2" id="bottleneck-heading">
            {bottleneck.heading}
          </h2>
        </div>

        <div className="measure reveal" style={{ "--i": 1 } as CSSProperties}>
          {bottleneck.paras.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>

        <div className="panels panels--3" style={{ marginTop: "clamp(48px, 5vw, 72px)" }}>
          {bottleneck.panels.map((panel, i) => (
            <div key={panel.num} className="reveal" style={{ "--i": i } as CSSProperties}>
              <p className="meta panel__num">{panel.num}</p>
              <h3 className="h3 panel__title">{panel.title}</h3>
              <p className="panel__body">{panel.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
