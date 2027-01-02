"use client"

import { useCallback, useEffect, useRef } from "react"
import { art, gates } from "@/lib/line-art"

type Point = { open: number; part: number; x: number; y: number }

/**
 * The hero's constraint opens as the pointer approaches it, and the lines part
 * softly around the pointer itself.
 *
 * Ported from the design export. Two things are deliberate:
 *
 * 1. The paths are written with setAttribute rather than React state. At 60fps
 *    a 37-line bundle re-renders ~3,400 path commands per frame; routing that
 *    through the reconciler would be the whole frame budget.
 * 2. The SVG ships with the rest-state paths already in it, so the art is
 *    correct with no JavaScript, on touch, and under reduced-motion — the
 *    animation only ever departs from a frame that is already right.
 *
 * The copy arrives as `children` so it stays server-rendered; only this shell
 * is client code.
 */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const artRef = useRef<SVGSVGElement>(null)
  const linesRef = useRef<SVGPathElement>(null)
  const gateRef = useRef<SVGPathElement>(null)
  const now = useRef<Point | null>(null)
  const goal = useRef<Point | null>(null)
  const raf = useRef(0)

  const tick = useCallback(() => {
    raf.current = 0
    const n = now.current
    const g = goal.current
    if (!n || !g || !linesRef.current || !gateRef.current) return

    let rest = true
    for (const key of ["open", "part", "x", "y"] as const) {
      const gap = g[key] - n[key]
      const tiny = key === "x" || key === "y" ? 0.3 : 0.002
      if (Math.abs(gap) > tiny) {
        n[key] += gap * (key === "open" ? 0.06 : 0.1)
        rest = false
      } else {
        n[key] = g[key]
      }
    }

    const k = 0.07 + 0.83 * n.open
    let d = ""
    for (let i = 0; i < 37; i++) {
      const off = ((i / 36) * 2 - 1) * 199
      for (let s = 0; s <= 90; s++) {
        const x = 16 * s
        const t = (x - 980) / 235
        let y = 200 + off * (1 - (1 - k) * Math.exp(-t * t))
        const u = (x - n.x) / 150
        const v = (y - n.y) / 62
        y += 26 * n.part * v * Math.exp(-u * u - v * v)
        d += `${s ? "L" : "M"}${x} ${y.toFixed(2)}`
      }
    }

    const reach = 10 + 199 * k
    const len = 84 * (1 - n.open)
    linesRef.current.setAttribute("d", d)
    gateRef.current.setAttribute(
      "d",
      `M980 ${200 - reach - len}V${200 - reach}M980 ${200 + reach}V${200 + reach + len}`,
    )

    if (!rest) raf.current = requestAnimationFrame(tick)
  }, [])

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (
        !matchMedia("(hover: hover)").matches ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return
      }
      const el = artRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width) * 1440
      const y = ((e.clientY - r.top) / r.height) * 400
      const dx = (x - 980) / 480
      const dy = Math.max(0, Math.abs(y - 200) - 60) / 330
      goal.current = {
        open: Math.min(1, 1.15 * Math.exp(-dx * dx - dy * dy)),
        part: y > -60 && y < 460 ? 1 : 0,
        x,
        y,
      }
      if (!now.current) now.current = { open: 0, part: 0, x, y }
      if (!raf.current) raf.current = requestAnimationFrame(tick)
    },
    [tick],
  )

  const onLeave = useCallback(() => {
    if (!goal.current) return
    goal.current = { ...goal.current, open: 0, part: 0 }
    if (!raf.current) raf.current = requestAnimationFrame(tick)
  }, [tick])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  return (
    <section className="hero" onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
      <svg
        ref={artRef}
        className="hero__art"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          ref={linesRef}
          d={art.heroLines}
          fill="none"
          stroke="#16181B"
          strokeOpacity="0.5"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <path
          ref={gateRef}
          d={gates.hero}
          fill="none"
          stroke="#1E3A2F"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </section>
  )
}
