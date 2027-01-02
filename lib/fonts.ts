import { Schibsted_Grotesk, Spectral } from "next/font/google"

// The design uses exactly two families: Schibsted Grotesk for everything, and
// Spectral 300 for the founder's pull quote. Both are variable-weight on
// Google Fonts, so one file per family covers the range the page asks for.
const body = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
})

const quote = Spectral({
  subsets: ["latin"],
  weight: ["300"],
  variable: "--font-quote",
  display: "swap",
  // One blockquote uses it, far below the fold; preloading it competes with
  // the body face on the critical path.
  preload: false,
})

export const fontVars = `${body.variable} ${quote.variable}`
