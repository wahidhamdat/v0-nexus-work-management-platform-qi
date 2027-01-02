import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { lines } from "@/lib/line-art"

export const alt = "Monakes — AI that removes what slows your business down"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// The page's own motif at card scale: fewer lines than the hero so the strokes
// stay distinct after the card is downscaled in a timeline preview.
const ART = lines(1200, 200, 19, 820, 190, 0.08)

export default async function Image() {
  const [regular, medium] = await Promise.all([
    readFile(join(process.cwd(), "assets/SchibstedGrotesk-Regular.ttf")),
    readFile(join(process.cwd(), "assets/SchibstedGrotesk-Medium.ttf")),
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
          background: "#F7F6F2",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px 0" }}>
          <span
            style={{
              fontFamily: "Grotesk Medium",
              fontSize: 26,
              letterSpacing: -0.65,
              color: "#16181B",
            }}
          >
            Monakes
          </span>
          <div
            style={{
              fontFamily: "Grotesk",
              fontSize: 72,
              lineHeight: 1.02,
              letterSpacing: -2.5,
              color: "#16181B",
              maxWidth: 940,
              marginTop: 56,
              display: "flex",
            }}
          >
            AI that removes what slows your business down.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Grotesk",
              fontSize: 22,
              color: "#5A5C5F",
              padding: "0 72px 40px",
              display: "flex",
            }}
          >
            One constraint at a time, on your own data, owned by you.
          </div>
          <svg width={1200} height={200} viewBox="0 0 1200 200" style={{ display: "flex" }}>
            <path d={ART} fill="none" stroke="#16181B" strokeOpacity="0.5" strokeWidth="1" />
            <path d="M820 38V84M820 116V162" fill="none" stroke="#1E3A2F" strokeWidth="3" />
          </svg>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Grotesk", data: regular, style: "normal", weight: 400 },
        { name: "Grotesk Medium", data: medium, style: "normal", weight: 500 },
      ],
    },
  )
}
