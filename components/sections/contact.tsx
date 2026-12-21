import type { CSSProperties } from "react"
import { Arrow, Label } from "@/components/primitives"
import { site } from "@/lib/content/site"

export function Contact() {
  const { contact } = site
  return (
    <section className="section section--panel" id="contact" aria-labelledby="contact-heading">
      <div className="wrap contact">
        <div className="reveal">
          <Label>{contact.label}</Label>
          <h2 className="h2" id="contact-heading" style={{ marginTop: 20 }}>
            {contact.heading}
          </h2>
          <p className="measure" style={{ marginTop: 24 }}>
            {contact.body}
          </p>
          <p style={{ marginTop: 32 }}>
            <a className="btn btn--seal" href={contact.cta.href} target="_blank" rel="noopener noreferrer">
              {contact.cta.label}
              <Arrow />
            </a>
          </p>
        </div>

        <div className="contact__details">
          {contact.details.map((detail, i) => (
            <div key={detail.label} className="contact__detail reveal" style={{ "--i": i } as CSSProperties}>
              <p className="meta">{detail.label}</p>
              <p className="contact__value">
                {"href" in detail && detail.href ? (
                  <a className="link" href={detail.href}>
                    {detail.value}
                  </a>
                ) : (
                  detail.value
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
