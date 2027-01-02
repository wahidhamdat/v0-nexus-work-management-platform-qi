import { site } from "@/lib/content/site"

export function Reality() {
  const { reality } = site
  return (
    <section className="pad" style={{ paddingBlock: "clamp(104px, 12vw, 176px)" }}>
      <div className="rv split">
        <p className="eyebrow split__label">{reality.eyebrow}</p>
        <div className="split__body">
          <h2 className="h2-lg">{reality.title}</h2>
          <div className="reality__cols">
            <p className="muted pretty">{reality.body[0]}</p>
            <p className="pretty">{reality.body[1]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
