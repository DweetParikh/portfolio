import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GRID = 28;
const gridColor = "#E3E1D8";

// Read at build time. The renderer accepts .woff but not .woff2.
const font = (family: string, weight: number) =>
  readFile(
    join(
      process.cwd(),
      `node_modules/@fontsource/${family}/files/${family}-latin-${weight}-normal.woff`,
    ),
  );

export default async function OpengraphImage() {
  const [sansBold, mono] = await Promise.all([font("geist-sans", 700), font("geist-mono", 500)]);
  const lines = (length: number) =>
    Array.from({ length: Math.ceil(length / GRID) }, (_, i) => i * GRID);

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: "0 96px",
          background: "#F5F4EF",
          color: "#161616",
        }}
      >
        {lines(size.width).map((x) => (
          <div
            key={`x${x}`}
            style={{ position: "absolute", left: x, top: 0, width: 1, height: size.height, background: gridColor }}
          />
        ))}
        {lines(size.height).map((y) => (
          <div
            key={`y${y}`}
            style={{ position: "absolute", left: 0, top: y, width: size.width, height: 1, background: gridColor }}
          />
        ))}
        <div style={{ fontFamily: "Geist", fontSize: 128, letterSpacing: "-0.03em" }}>
          {site.hero.name}
        </div>
        <div style={{ fontFamily: "Geist Mono", fontSize: 42, color: "#555555", marginTop: 8 }}>
          {site.hero.subtitle}
        </div>
        <div style={{ display: "flex", marginTop: 56 }}>
          <div
            style={{
              fontFamily: "Geist",
              fontSize: 46,
              background: "#FFE14D",
              color: "#111111",
              padding: "10px 24px",
              transform: "rotate(-1.5deg)",
            }}
          >
            {site.meta.ogHighlight}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: sansBold, weight: 700 },
        { name: "Geist Mono", data: mono, weight: 500 },
      ],
    },
  );
}
