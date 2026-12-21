import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const alt = "Monakes — a closing desk for sales teams and agencies"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  const [serif, mono] = await Promise.all([
    readFile(join(process.cwd(), "assets/SourceSerif4-SemiBold.ttf")),
    readFile(join(process.cwd(), "assets/IBMPlexMono-Medium.ttf")),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FBFBFC",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 12, height: 12, background: "#8A1538" }} />
          <span style={{ fontFamily: "Mono", fontSize: 20, letterSpacing: 4, color: "#0E1116" }}>
            MONAKES
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Serif",
              fontSize: 64,
              lineHeight: 1.06,
              letterSpacing: -1.3,
              color: "#0E1116",
              maxWidth: 900,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>You are not short of pipeline.</span>
            <span style={{ color: "#8A1538" }}>You are short of closers.</span>
          </div>
          <div style={{ width: 96, height: 2, background: "#8A1538", marginTop: 36 }} />
        </div>

        <div style={{ fontFamily: "Mono", fontSize: 17, letterSpacing: 1.6, color: "#5A616B", display: "flex" }}>
          A CLOSING DESK · EDUCATION CITY, DOHA · MONAKES.COM
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Serif", data: serif, style: "normal", weight: 600 },
        { name: "Mono", data: mono, style: "normal", weight: 500 },
      ],
    }
  )
}
