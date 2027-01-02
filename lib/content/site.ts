/**
 * Every word on the page lives here. One page, one language, one file — so the
 * sections stay markup and the copy can be edited without reading React.
 *
 * Copy is transcribed verbatim from the Claude Design export
 * ("Monakes website", 2027-01-02). Curly quotes and non-breaking spaces are
 * deliberate; do not straighten them.
 */

const EMAIL = "hamdat@monakes.com"
const MAILTO = `mailto:${EMAIL}?subject=Book%20a%20conversation`

export const site = {
  brand: "Monakes",
  email: EMAIL,
  mailto: MAILTO,
  cta: "Book a conversation",

  hero: {
    title: "AI that removes what slows your business down.",
    lede:
      "We build practical AI systems for established companies. One constraint at a time, on your own data, owned by you.",
    secondary: { label: "See how we work", href: "#how" },
  },

  reality: {
    eyebrow: "The reality",
    title: "Your business has the data. Your team still does the work by hand.",
    body: [
      "Board packs rebuilt every month. Proposals started from blank pages. Reports that take days to assemble. Numbers scattered across tools, so leadership decides on last month’s picture.",
      "Most AI agencies answer this with another tool. We start with the problem.",
    ],
  },

  approach: {
    eyebrow: "Our approach",
    title: "We work like an operating partner, not a software vendor.",
    steps: [
      {
        art: "frameOne" as const,
        title: "Find the constraint.",
        body: "Every business has one bottleneck that matters most right now. We find it first.",
      },
      {
        art: "frameTwo" as const,
        title: "Remove it in weeks.",
        body: "We build an AI system that solves that one problem, on your data, in a workspace you own.",
      },
      {
        art: "frameThree" as const,
        title: "Move to the next.",
        body: "Once it’s solved, we map the next constraint and remove that too. The business gets faster each time.",
      },
    ],
  },

  start: {
    eyebrow: "Where we start",
    title: "One painful task, solved in 14 days.",
    body: "Every engagement begins with a fixed-scope project on a task your team repeats and dislikes. You see the result within two weeks, before any long commitment.",
    items: [
      { lead: "Board packs and management reports,", rest: "drafted from your own data" },
      { lead: "Tenders and proposals,", rest: "built from your past winning work" },
      { lead: "Investor decks and updates,", rest: "ready in hours instead of days" },
      { lead: "Client reports with commentary,", rest: "produced automatically" },
      { lead: "A private AI assistant", rest: "on your own documents and policies" },
      { lead: "One clear view of your numbers,", rest: "from first enquiry to cash" },
    ],
  },

  how: {
    eyebrow: "How it works",
    steps: [
      {
        n: "01.",
        title: "Conversation",
        body: "We learn where your team loses the most time and what your leadership needs to see.",
      },
      {
        n: "02.",
        title: "Entry project, 14 days",
        body: "A fixed scope and a fixed fee. We build, your team reviews, we measure the result.",
      },
      {
        n: "03.",
        title: "Pilot, 30 days",
        body: "We tackle your biggest operational constraint with a clear target.",
      },
      {
        n: "04.",
        title: "Partnership",
        body: "Each month we remove the next constraint. Everything we build stays yours.",
      },
    ],
  },

  why: {
    eyebrow: "Why Monakes",
    items: [
      {
        title: "Outcomes, not tools.",
        body: "We start from your business problem, never from a product we need to sell.",
      },
      {
        title: "You own everything.",
        body: "Your data, your workspace, your choice of AI model. No lock-in.",
      },
      {
        title: "Security first.",
        body: "We work inside your systems. Your data is never used to train AI models, and access ends when the work does.",
      },
      {
        title: "Fast, measured results.",
        body: "A working system within weeks, measured against the number you care about.",
      },
    ],
  },

  who: {
    eyebrow: "Who we work with",
    title: "Established companies, 25 to 1,000+ people.",
    body: "Professional services, construction and engineering, real estate, healthcare, education, logistics and finance teams in the United Kingdom, Europe, the Gulf and Turkey.",
  },

  founder: {
    eyebrow: "From the founder",
    quote:
      "“Most companies don’t need more AI tools. They need someone to find what’s really slowing them down and fix it properly. That’s what we do, one constraint at a time.”",
    name: "Hamdat,",
    role: "Founder",
  },

  faq: {
    eyebrow: "Questions",
    items: [
      {
        q: "Do we need technical staff to work with you?",
        a: "No. We build and set everything up, then train your team to run it.",
      },
      {
        q: "What happens to our data?",
        a: "It stays in your systems and under your control. We don’t use it to train AI models, and our access ends when the engagement ends.",
      },
      {
        q: "How much does it cost?",
        a: "Entry projects have a fixed fee agreed before we start, based on the scope. We’ll give you a clear price after a short conversation.",
      },
      {
        q: "What if it doesn’t work for us?",
        a: "The entry project is short and fixed-scope, so you judge the result before committing to anything longer.",
      },
    ],
  },

  close: {
    title: "What is slowing your business down?",
    body: "Tell us in a short conversation. If we can remove it, we’ll show you how and what it costs.",
  },

  footer: {
    legal: "Monakes is a trading name of MONAKESAI LIMITED, registered in England and Wales.",
    office:
      "Registered office: Office 17207, 182-184 High Street North, East Ham, London, E6 2JA, United Kingdom.",
    links: [
      { label: "Privacy policy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
      { label: "Contact", href: `mailto:${EMAIL}` },
    ],
    rights: "© 2027 MONAKESAI LIMITED",
  },
} as const
