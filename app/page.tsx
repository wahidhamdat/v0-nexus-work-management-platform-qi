import { SiteHeader } from "@/components/sections/site-header"
import { Hero } from "@/components/sections/hero"
import { Reality } from "@/components/sections/reality"
import { Approach } from "@/components/sections/approach"
import { Start } from "@/components/sections/start"
import { How } from "@/components/sections/how"
import { Why } from "@/components/sections/why"
import { Who } from "@/components/sections/who"
import { Founder } from "@/components/sections/founder"
import { Faq } from "@/components/sections/faq"
import { Close } from "@/components/sections/close"
import { SiteFooter } from "@/components/sections/site-footer"

export default function Page() {
  return (
    <>
      <a className="skip" href="#top">
        Skip to content
      </a>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Reality />
        <Approach />
        <Start />
        <How />
        <Why />
        <Who />
        <Founder />
        <Faq />
        <Close />
      </main>
      <SiteFooter />
    </>
  )
}
