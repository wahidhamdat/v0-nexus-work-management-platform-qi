import { site } from "@/lib/content/site"

export function Founder() {
  const { founder } = site
  return (
    <section className="pad band">
      <div className="rv split rule-top">
        <h2 className="eyebrow split__label">{founder.eyebrow}</h2>
        <figure className="split__body">
          <blockquote className="quote">{founder.quote}</blockquote>
          <figcaption style={{ marginTop: "40px" }}>
            <span style={{ fontWeight: 500 }}>{founder.name}</span>{" "}
            <span className="muted">{founder.role}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
