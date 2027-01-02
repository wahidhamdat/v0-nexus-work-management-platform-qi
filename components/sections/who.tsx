import { site } from "@/lib/content/site"

export function Who() {
  const { who } = site
  return (
    <section className="pad band">
      <div className="rv split rule-top">
        <p className="eyebrow split__label">{who.eyebrow}</p>
        <div className="split__body">
          <h2 className="h2-lg">{who.title}</h2>
          <p className="muted who__body">{who.body}</p>
        </div>
      </div>
    </section>
  )
}
