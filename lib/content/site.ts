/**
 * Every word on the page lives here. One page, one language, one file — so the
 * sections stay markup and the copy can be edited without reading React.
 */

const CALL = "https://calendly.com/wahidhamdat30/30min"
const EMAIL = "info@monakes.com"

export const site = {
  brand: "MONAKES",
  skip: "Skip to content",
  call: CALL,
  email: EMAIL,

  nav: {
    links: [
      { label: "The bottleneck", href: "#bottleneck" },
      { label: "The desk", href: "#desk" },
      { label: "How it runs", href: "#method" },
      { label: "Engagement", href: "#engagement" },
    ],
    cta: { label: "Book a working call", href: CALL },
    menu: "Menu",
    theme: "Theme",
  },

  rail: [
    { id: "bottleneck", label: "§01 BOTTLENECK" },
    { id: "desk", label: "§02 THE DESK" },
    { id: "handoff", label: "§03 HANDOFF" },
    { id: "method", label: "§04 HOW IT RUNS" },
    { id: "fit", label: "§05 WHO WE SIT INSIDE" },
    { id: "record", label: "§06 THE RECORD" },
    { id: "engagement", label: "§07 ENGAGEMENT" },
    { id: "contact", label: "§08 CONTACT" },
  ],

  hero: {
    eyebrow: "CLOSING DESK · EDUCATION CITY, DOHA, QATAR",
    headline: ["You are not short of pipeline.", "You are short of closers."],
    lede:
      "Monakes is a closing desk. We work inside your sales department or your agency — your CRM, your pricing, your contract, your name on the email — and take deals from the booked meeting to the signature. Your team keeps opening. Your accounts stay yours.",
    ctas: [
      { label: "Book a working call", href: CALL },
      { label: "Email the desk", href: `mailto:${EMAIL}` },
    ],
    strip: [
      "WE WORK INSIDE YOUR STACK, UNDER YOUR NAME",
      "THE HANDOFF STARTS AT THE BOOKED MEETING",
      "EVERY CALL RECORDED AND WRITTEN UP",
      "ONE CLIENT PER CATEGORY, PER MARKET",
    ],
  },

  bottleneck: {
    label: "§01 — THE BOTTLENECK",
    heading: "A booked meeting is not a deal. Most of them end as one conversation.",
    paras: [
      "Sales teams are built to open. Sequences, ads, events, referrals, partners — the calendar fills. Then the same person who was good at starting the conversation is asked to run a negotiation, hold a price under pressure, read a procurement process and ask for a signature. Those are different jobs. They are rarely the same person.",
      "The failure is quiet. Nobody loses the deal in the room. The call goes well, a proposal goes out, the thread goes cold, and the opportunity sits in the CRM at sixty per cent until the quarter closes without it.",
    ],
    panels: [
      {
        num: "01",
        title: "The call goes well and nothing is agreed",
        body:
          "It ends on “send me something” with no next step and no date. The deal is already slipping and the rep has logged it as positive.",
      },
      {
        num: "02",
        title: "The proposal goes out and goes quiet",
        body:
          "Two follow-ups, no answer, and the rep moves to a fresher opportunity. Nobody is uncomfortable and nothing closes.",
      },
      {
        num: "03",
        title: "The deal closes on price",
        body:
          "The real objection was never handled, so the only lever left was the discount. Margin pays for the conversation that did not happen.",
      },
    ],
  },

  desk: {
    label: "§02 — WHAT THE DESK IS",
    heading: "A closing desk. Not an agency, not a hire, not a playbook.",
    paras: [
      "Monakes is a small group of closers that plugs into a sales organisation which already has demand. We join your calls, work your CRM, quote your prices and send from your domain. To the buyer we are your team, because for the length of the engagement that is exactly what we are.",
      "Nothing about the way you sell has to change first. We take the offer as it is, close against it, and tell you what we hit on the way.",
    ],
    blocks: [
      {
        title: "Not a lead-gen vendor",
        body:
          "The desk starts after the meeting is booked. What fills the calendar stays your business, and we do not bill for it.",
      },
      {
        title: "Not a consultancy",
        body:
          "No audit, no workshop, no framework for somebody else to run. We are on the call, in the thread, and in the negotiation.",
      },
      {
        title: "Not a staffing firm",
        body:
          "You are not hiring, onboarding, ramping or carrying a closer for two quarters to find out whether they can close.",
      },
    ],
  },

  handoff: {
    label: "§03 — WHERE THE DESK SITS",
    heading: "The handoff is the whole design.",
    body:
      "Everything before the booked meeting belongs to your team. Everything after the signature belongs to your team. The desk owns the middle — the stretch that is measured in close rate, cycle length and discount given.",
    stages: [
      {
        owner: "YOUR TEAM",
        title: "Top of funnel",
        detail: "Outbound, ads, events, referrals, partners. Unchanged, and not something we charge for.",
      },
      {
        owner: "THE DESK",
        title: "Handoff to signature",
        detail: "A named closer, a cap on live deals, and written rules for what reaches us.",
        beats: ["Discovery", "Proposal", "Negotiation", "Signature"],
      },
      {
        owner: "YOUR TEAM",
        title: "Delivery and renewal",
        detail: "The account never leaves you. We do not own the customer and we do not sit between you and them.",
      },
    ],
  },

  method: {
    label: "§04 — HOW IT RUNS",
    heading: "Four weeks in, the desk is closing. Not studying.",
    steps: [
      {
        num: "01",
        title: "Intake in days, not weeks",
        body:
          "Your recordings, your pricing, your contract and your last twenty lost deals. We learn the floor you will not go below and the objection you keep losing to.",
      },
      {
        num: "02",
        title: "Handoff rules in writing",
        body:
          "What counts as a qualified meeting, what reaches the desk, what stays with your rep, and who answers the buyer. Agreed before the first call.",
      },
      {
        num: "03",
        title: "The desk runs the close",
        body:
          "Discovery, proposal, negotiation, signature. Your CRM updated the same day, in your fields, by us — not reconstructed at the end of the month.",
      },
      {
        num: "04",
        title: "One number every week",
        body:
          "What moved, what stalled, and why. A sentence per deal from the person who was on the call, not a dashboard that agrees with itself.",
      },
    ],
  },

  fit: {
    label: "§05 — WHO WE SIT INSIDE",
    heading: "Two rooms, the same gap.",
    columns: [
      {
        title: "Sales departments",
        body:
          "More meetings than closers. A founder who is still the best closer in the company and is now the constraint on it. Or a team that prospects well, negotiates badly, and cannot wait two quarters for a hire to ramp.",
        points: [
          "A segment or territory handed to the desk, with the rest untouched",
          "Your reps keep their accounts and their commission on what they own",
          "A second voice on the calls your team is losing",
        ],
      },
      {
        title: "Agencies",
        body:
          "You generate pipeline for your clients and get judged on what closes. The desk works under your brand and closes for your clients, so the result no longer depends on a sales team you do not control.",
        points: [
          "White-label: your brand on the calls, your name in the inbox",
          "Close rate becomes something you can quote in the pitch",
          "Retention stops turning on your client's own hiring",
        ],
      },
    ],
  },

  record: {
    label: "§06 — THE RECORD",
    heading: "A closing desk should be the easiest part of your business to audit.",
    body:
      "Outsourcing the close usually means losing sight of it. This one is built the other way round: the work leaves a record you own, in systems you own, from the first call.",
    blocks: [
      {
        title: "Calls recorded, calls summarised",
        body: "With consent, on your tooling. The summary lands in the deal, not in a folder we keep.",
      },
      {
        title: "Written up the day it moves",
        body: "Stage, next step, date and the reason it changed — in your CRM fields, by the person on the call.",
      },
      {
        title: "Discounts logged with the reason",
        body: "Every concession has a name against it. You can see exactly what your price held against, and where it did not.",
      },
    ],
    close:
      "When the engagement ends you keep all of it — the notes, the objection handling, the sequences, the recordings. A team that wants to run the same process without us is a good outcome, not a leak.",
  },

  engagement: {
    label: "§07 — ENGAGEMENT",
    heading: "Two ways in. Both have an end date.",
    options: [
      {
        kind: "EMBEDDED DESK",
        title: "A named closer inside your team",
        body:
          "A monthly desk fee and a share of what closes. Defined segment, capped live deals, your tooling, your brand. Minimum term ninety days, because a close rate measured over three weeks is noise.",
        cta: { label: "Book a working call", href: CALL },
      },
      {
        kind: "CLOSE-ONLY",
        title: "Paid on what signs",
        body:
          "No desk fee. A share of the revenue on deals we take from handoff to signature. Tighter scope, fewer deals, and the fastest way to find out whether the desk works on your offer.",
        cta: { label: "Ask about close-only", href: `mailto:${EMAIL}?subject=Close-only%20engagement` },
      },
    ],
    terms: [
      { term: "Exclusivity", detail: "One client per category, per market. We will not run a desk for two firms selling the same thing to the same buyers." },
      { term: "Capacity", detail: "The desk takes a small number of engagements at a time. When it is full, it is full." },
      { term: "Exit", detail: "Thirty days' notice after the minimum term, and you keep the record of everything the desk did." },
    ],
  },

  contact: {
    label: "§08 — CONTACT",
    heading: "Bring one stalled deal to the call.",
    body:
      "A working call, not a pitch. Bring a deal that should have closed and did not — the recording if you have one, the proposal if you do not. We will tell you what we would have done differently, whether we would take it, and what the desk would cost. If the answer is that you do not need one, you will hear that too.",
    cta: { label: "Book a working call", href: CALL },
    details: [
      { label: "EMAIL", value: EMAIL, href: `mailto:${EMAIL}` },
      { label: "OFFICE", value: "Education City, Doha, Qatar" },
      { label: "HOURS", value: "Sunday to Thursday, Arabian Standard Time" },
    ],
  },

  footer: {
    legal: "Monakes for Artificial Intelligence Solutions LLC",
    address: "Education City, Doha, Qatar",
    rights: "© 2026 Monakes. All rights reserved.",
  },
} as const
