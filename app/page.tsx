import { Enhancements } from "@/components/enhancements"
import { Nav } from "@/components/nav"
import { Rail } from "@/components/rail"
import { Bottleneck } from "@/components/sections/bottleneck"
import { Contact } from "@/components/sections/contact"
import { Desk } from "@/components/sections/desk"
import { Engagement } from "@/components/sections/engagement"
import { Fit } from "@/components/sections/fit"
import { Handoff } from "@/components/sections/handoff"
import { Hero } from "@/components/sections/hero"
import { Method } from "@/components/sections/method"
import { Record } from "@/components/sections/record"
import { SiteFooter } from "@/components/sections/site-footer"
import { site } from "@/lib/content/site"

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://monakes.com/#organization",
      name: "Monakes",
      legalName: "Monakes for Artificial Intelligence Solutions LLC",
      url: "https://monakes.com",
      email: "info@monakes.com",
      description:
        "Monakes is a closing desk: embedded closers who work inside a client's sales department or agency and take deals from the booked meeting to the signature.",
      areaServed: ["QA", "AE", "SA", "GB", "US"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Education City",
        addressLocality: "Doha",
        addressCountry: "QA",
      },
      knowsAbout: [
        "B2B sales closing",
        "deal negotiation",
        "pipeline conversion",
        "white-label closing for agencies",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://monakes.com/#website",
      url: "https://monakes.com",
      name: "Monakes",
      inLanguage: "en",
      publisher: { "@id": "https://monakes.com/#organization" },
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <a className="skip" href="#main">
        {site.skip}
      </a>

      <Nav />
      <Rail />

      <main id="main">
        <Hero />
        <Bottleneck />
        <Desk />
        <Handoff />
        <Method />
        <Fit />
        <Record />
        <Engagement />
        <Contact />
      </main>

      <SiteFooter />
      <Enhancements />
    </>
  )
}
