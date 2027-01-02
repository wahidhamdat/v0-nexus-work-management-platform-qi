import { site } from "@/lib/content/site"

export function Why() {
  const { why } = site
  return (
    <section className="pad" style={{ paddingBottom: "clamp(72px, 9vw, 128px)" }}>
      <h2 className="rv eyebrow" style={{ marginBottom: "clamp(36px, 4vw, 56px)" }}>
        {why.eyebrow}
      </h2>
      <div className="why">
        {why.items.map((item) => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p className="muted pretty">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
