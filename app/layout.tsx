import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { BOOT } from "@/lib/boot"
import { fontVars } from "@/lib/fonts"
import "./globals.css"

const TITLE = "Monakes — A Closing Desk for Sales Teams and Agencies"
const DESCRIPTION =
  "Monakes is a closing desk. We work inside your sales department or your agency — your CRM, your pricing, your name on the email — and take deals from the booked meeting to the signature. Education City, Doha, Qatar."

export const metadata: Metadata = {
  metadataBase: new URL("https://monakes.com/"),
  title: { default: TITLE, template: "%s | Monakes" },
  description: DESCRIPTION,
  applicationName: "Monakes",
  authors: [{ name: "Monakes", url: "https://monakes.com" }],
  creator: "Monakes",
  publisher: "Monakes",
  keywords: [
    "closing desk",
    "outsourced closing",
    "embedded sales closers",
    "white label closing for agencies",
    "sales closers Qatar",
    "B2B sales closing service",
    "close rate",
    "Doha",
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
    locale: "en_US",
    url: "https://monakes.com/",
    siteName: "Monakes",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  category: "business",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBFBFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0C0F" },
  ],
  colorScheme: "light dark",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVars}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
