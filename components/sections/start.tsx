import { art } from "@/lib/line-art"
import { site } from "@/lib/content/site"

export function Start() {
  const { start } = site
  return (
    <section className="pad band">
      <div className="start rule-top">
        <div className="rv">
          <p className="eyebrow">{start.eyebrow}</p>
          <h2 className="h2-lg start__title">{start.title}</h2>
          <svg
            className="start__ticks"
            viewBox="0 0 400 56"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={art.dayTicks}
              fill="none"
              stroke="#16181B"
              strokeOpacity="0.55"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M398 0V56"
              fill="none"
              stroke="#1E3A2F"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <p className="muted pretty start__body">{start.body}</p>
        </div>
        <ul className="rv start__list">
          {start.items.map((item) => (
            <li key={item.lead}>
              <strong>{item.lead}</strong> <span>{item.rest}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
