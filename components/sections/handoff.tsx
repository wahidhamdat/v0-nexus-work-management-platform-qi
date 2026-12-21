import type { CSSProperties } from "react"
import { Label } from "@/components/primitives"
import { site } from "@/lib/content/site"

function Chevron() {
  return (
    <li className="flow__arrow" aria-hidden="true">
      <svg viewBox="0 0 18 18">
        <path d="M4 6.5 9 11.5l5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </li>
  )
}

export function Handoff() {
  const { handoff } = site
  const [before, desk, after] = handoff.stages

  return (
    <section className="section" id="handoff" aria-labelledby="handoff-heading">
      <div className="wrap">
        <div className="section-head section-head--wide reveal">
          <Label>{handoff.label}</Label>
          <h2 className="h2" id="handoff-heading">
            {handoff.heading}
          </h2>
          <p className="section-head__lede muted">{handoff.body}</p>
        </div>

        <ol className="flow">
          <li className="flow__stage reveal">
            <span className="meta flow__owner">{before.owner}</span>
            <p className="flow__title">{before.title}</p>
            <p className="flow__detail">{before.detail}</p>
          </li>

          <Chevron />

          <li className="flow__stage flow__stage--desk reveal" style={{ "--i": 1 } as CSSProperties}>
            <span className="meta flow__owner">{desk.owner}</span>
            <p className="flow__title">{desk.title}</p>
            <p className="flow__detail">{desk.detail}</p>
            <ol className="flow__beats">
              {desk.beats?.map((beat) => (
                <li key={beat}>{beat}</li>
              ))}
            </ol>
          </li>

          <Chevron />

          <li className="flow__stage reveal" style={{ "--i": 2 } as CSSProperties}>
            <span className="meta flow__owner">{after.owner}</span>
            <p className="flow__title">{after.title}</p>
            <p className="flow__detail">{after.detail}</p>
          </li>
        </ol>
      </div>
    </section>
  )
}
