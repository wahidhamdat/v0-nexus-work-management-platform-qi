import { site } from "@/lib/content/site"

export function How() {
  const { how } = site
  return (
    <section id="how" className="pad band" style={{ scrollMarginTop: "76px" }}>
      <h2 className="rv eyebrow rule-top">{how.eyebrow}</h2>
      <ol className="rv steps">
        {how.steps.map((step) => (
          <li key={step.n}>
            <div className="steps__tick" aria-hidden="true" />
            <p className="steps__n">{step.n}</p>
            <h3 className="h3">{step.title}</h3>
            <p className="muted pretty">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
