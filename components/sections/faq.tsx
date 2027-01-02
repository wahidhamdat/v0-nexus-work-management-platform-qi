import { site } from "@/lib/content/site"

export function Faq() {
  const { faq } = site
  return (
    <section className="pad band">
      <div className="split rule-top">
        <h2 className="eyebrow split__label" style={{ paddingTop: 0 }}>
          {faq.eyebrow}
        </h2>
        <div className="split__body">
          {faq.items.map((item) => (
            <div className="rv faq__row" key={item.q}>
              <h3>{item.q}</h3>
              <p className="muted pretty">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
