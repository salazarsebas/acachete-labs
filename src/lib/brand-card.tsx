import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const FONT_DIR = join(process.cwd(), "src/assets/fonts");

const PAPER = "#0c0b09";
const INK = "#ece7da";
const INK3 = "#7a7466";
const RULE = "#2a2720";
const MARK = "#e0603f";

const HEADLINE = "Open-source infrastructure for the problems that don’t have good tooling yet.";
const META = "ACACHETE LABS · SOFTWARE LABORATORY · CARTAGO, COSTA RICA";
const TOPICS = "BLOCKCHAIN · ZERO-KNOWLEDGE · AI INFRASTRUCTURE";

/** Shared renderer for the social card (1200x630) and the X header (1500x500). */
export async function brandCard(width: number, height: number, variant: "og" | "header" | "linkedin") {
  const [serif, mono] = await Promise.all([
    readFile(join(FONT_DIR, "newsreader-latin-400-normal.woff")),
    readFile(join(FONT_DIR, "ibm-plex-mono-latin-400-normal.woff")),
  ]);
  const isHeader = variant === "header" || variant === "linkedin";
  const avatarClearance = variant === "linkedin" ? 420 : 180;
  const pad = 72;
  const fonts = [
    { name: "Newsreader", data: serif, style: "normal" as const, weight: 400 as const },
    { name: "Plex Mono", data: mono, style: "normal" as const, weight: 400 as const },
  ];

  if (isHeader) {
    // Two lines, nothing else. Centered slightly right so the avatar never covers it.
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: PAPER,
            paddingLeft: avatarClearance,
          }}
        >
          <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: variant === "linkedin" ? 76 : 92, letterSpacing: -2.5, color: INK }}>
            Open-source infrastructure
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 26 }}>
            <div style={{ width: 9, height: 9, background: MARK }} />
            <div style={{ fontFamily: "Plex Mono", fontSize: 24, letterSpacing: 2, color: INK3 }}>acachete.xyz</div>
          </div>
        </div>
      ),
      { width, height, fonts },
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          padding: isHeader ? `56px ${pad}px 48px ${pad}px` : `${pad}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: isHeader ? "flex-end" : "space-between" }}>
          {isHeader ? null : (
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 14, height: 14, background: MARK }} />
              <div style={{ fontFamily: "Newsreader", fontSize: 34 }}>Acachete Labs</div>
            </div>
          )}
          <div style={{ fontFamily: "Plex Mono", fontSize: 15, letterSpacing: 1.5, color: INK3 }}>{TOPICS}</div>
        </div>

        <div
          style={{
            display: "flex",
            fontFamily: "Newsreader",
            fontSize: isHeader ? 60 : 68,
            lineHeight: 1.02,
            letterSpacing: -1.6,
            maxWidth: isHeader ? 1080 : 1000,
            marginLeft: isHeader ? 300 : 0,
          }}
        >
          {HEADLINE}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `1.5px solid ${isHeader ? RULE : INK}`,
            paddingTop: 18,
            fontFamily: "Plex Mono",
            fontSize: 15,
            letterSpacing: 1.5,
            color: INK3,
            marginLeft: isHeader ? 300 : 0,
          }}
        >
          <div style={{ display: "flex" }}>{META}</div>
          <div style={{ display: "flex", color: MARK }}>acachete.xyz</div>
        </div>
      </div>
    ),
    {
      width,
      height,
      fonts: [
        { name: "Newsreader", data: serif, style: "normal", weight: 400 },
        { name: "Plex Mono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
