/**
 * The page's line art is generated, not drawn. One function produces every
 * path: a bundle of parallel horizontal lines, optionally squeezed toward the
 * centre around x = c — the visual argument the copy makes, a constraint that
 * pinches flow and then opens.
 *
 * Transcribed from the design export's DCLogic class. It is pure arithmetic
 * with no DOM or randomness, so it runs once at module scope and the paths are
 * inlined into the server-rendered HTML; the browser downloads no code to draw
 * the static art. Only the hero's pointer response needs the client.
 */
export function lines(
  w: number,
  h: number,
  n: number,
  c: number | null,
  spread = 0,
  k = 0,
): string {
  const mid = h / 2
  const steps = 90
  let d = ""
  for (let i = 0; i < n; i++) {
    const off = ((i / (n - 1)) * 2 - 1) * (mid - 1)
    if (c == null) {
      // No constraint: a straight rule, two points instead of ninety.
      d += `M0 ${(mid + off).toFixed(1)}H${w}`
      continue
    }
    for (let s = 0; s <= steps; s++) {
      const x = (w * s) / steps
      const t = (x - c) / spread
      const y = mid + off * (1 - (1 - k) * Math.exp(-t * t))
      d += `${s ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(2)}`
    }
  }
  return d
}

/** Thirteen ticks for the fourteen-day entry project. */
function dayTicks(): string {
  let d = ""
  for (let i = 0; i < 13; i++) d += `M${(2 + (396 * i) / 13).toFixed(1)} 28V56`
  return d
}

export const art = {
  heroLines: lines(1440, 400, 37, 980, 235, 0.07),
  openLines: lines(1440, 400, 29, null),
  frameOne: lines(400, 140, 15, 200, 66, 0.09),
  frameTwo: lines(400, 140, 15, null),
  frameThree: lines(400, 140, 15, 260, 60, 0.09),
  dayTicks: dayTicks(),
} as const

/** The gate strokes that sit over each squeezed bundle, at rest. */
export const gates = {
  hero: "M980 92.07V176.07M980 223.93V307.93",
  frameOne: "M200 26V59M200 81V114",
  frameThree: "M260 26V59M260 81V114",
} as const

export type ArtKey = keyof typeof art
