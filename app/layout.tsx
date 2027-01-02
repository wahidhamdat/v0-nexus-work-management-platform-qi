import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { fontVars } from "@/lib/fonts"
import { site } from "@/lib/content/site"
import "./globals.css"

const TITLE = "Monakes | AI that removes what slows your business down"
const DESCRIPTION =
  "Monakes builds practical AI systems for established companies. We start with one painful task, deliver in 14 days, and remove your next constraint after that."

export const metadata: Metadata = {
  metadataBase: new URL("https://monakes.com/"),
  title: { default: TITLE, template: "%s | Monakes" },
  description: DESCRIPTION,
  applicationName: "Monakes",
  authors: [{ name: "Monakes", url: "https://monakes.com" }],
  creator: "Monakes",
  publisher: "Monakes",
  keywords: [
    "AI consultancy",
    "AI systems for business",
    "AI automation for established companies",
    "board pack automation",
    "proposal automation",
    "private AI assistant",
    "AI operating partner",
    "AI agency London",
    "Monakes",
  ],
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "https://monakes.com/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" as const, "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://monakes.com/",
    siteName: "Monakes",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  category: "business",
}

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
  colorScheme: "light",
}

/**
 * Organization plus the four questions the page already answers. The FAQ block
 * mirrors the visible copy exactly — a mismatch between the two is what gets
 * rich results withdrawn.
 */
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://monakes.com/#organization",
      name: "Monakes",
      legalName: "MONAKESAI LIMITED",
      url: "https://monakes.com/",
      email: site.email,
      description: DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Office 17207, 182-184 High Street North, East Ham",
        addressLocality: "London",
        postalCode: "E6 2JA",
        addressCountry: "GB",
      },
      areaServed: [
        { "@type": "Place", name: "United Kingdom" },
        { "@type": "Place", name: "Europe" },
        { "@type": "Place", name: "Gulf Cooperation Council" },
        { "@type": "Place", name: "Turkey" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://monakes.com/#website",
      url: "https://monakes.com/",
      name: "Monakes",
      inLanguage: "en-GB",
      publisher: { "@id": "https://monakes.com/#organization" },
    },
    {
      "@type": "FAQPage",
      "@id": "https://monakes.com/#faq",
      mainEntity: site.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" dir="ltr" className={fontVars}>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
