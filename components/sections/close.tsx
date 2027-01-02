import { art } from "@/lib/line-art"
import { site } from "@/lib/content/site"

export function Close() {
  const { close } = site
  return (
    <section className="close">
      <div className="pad close__inner">
        <h2 className="close__title">{close.title}</h2>
        <div className="close__row">
          <p className="close__body">{close.body}</p>
          <div className="close__actions">
            <a className="btn btn--lg btn--inv" href={site.mailto}>
              {site.cta}
            </a>
            <a className="link-u link-u--inv" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
      </div>
      <svg
        className="close__art"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d={art.openLines}
          fill="none"
          stroke="#F7F6F2"
          strokeOpacity="0.42"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </section>
  )
}
