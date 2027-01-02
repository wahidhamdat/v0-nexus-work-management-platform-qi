import { art, gates } from "@/lib/line-art"
import { site } from "@/lib/content/site"

const GATE: Record<string, string | undefined> = {
  frameOne: gates.frameOne,
  frameThree: gates.frameThree,
}

export function Approach() {
  const { approach } = site
  return (
    <section className="pad band">
      <div className="rv split rule-top">
        <p className="eyebrow split__label">{approach.eyebrow}</p>
        <h2 className="h2-lg split__body">{approach.title}</h2>
      </div>
      <div className="rv approach__grid">
        {approach.steps.map((step) => (
          <div key={step.title}>
            <svg
              className="frame-art"
              viewBox="0 0 400 140"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d={art[step.art]}
                fill="none"
                stroke="#16181B"
                strokeOpacity="0.55"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              {GATE[step.art] ? (
                <path
                  d={GATE[step.art]}
                  fill="none"
                  stroke="#1E3A2F"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                />
              ) : null}
            </svg>
            <h3 className="h3 approach__title">{step.title}</h3>
            <p className="muted pretty approach__body">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
