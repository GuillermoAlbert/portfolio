import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Locale } from "@/lib/i18n";

// Shared builder for the per-locale build-time Open Graph cards (1200×630).
// Each locale route renders its own `opengraph-image.tsx` so LinkedIn/Slack/X
// previews match the shared route's language.
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";
export const OG_ALT = "Guillermo Albert García — Backend-first Full Stack Developer";

const LOCATION: Record<Locale, string> = {
  es: "Daroca, Zaragoza (ES)",
  en: "Daroca, Zaragoza (ES)",
  fr: "Daroca, Saragosse (ES)",
};

export async function renderOpengraphImage(locale: Locale) {
  // The card mirrors the site's own type system so it reads as a capture of
  // the page: Space Grotesk Bold on the name (the hero's --display face) and
  // Hanken Grotesk for everything else (the body face). All statically
  // instanced because Satori doesn't do variable fonts, and passing a fonts
  // array drops Satori's built-in default sans anyway.
  const display = await readFile(
    join(process.cwd(), "components/fonts/SpaceGrotesk-Bold.ttf")
  );
  const hanken = await readFile(
    join(process.cwd(), "components/fonts/HankenGrotesk-Regular.ttf")
  );
  const hankenSemi = await readFile(
    join(process.cwd(), "components/fonts/HankenGrotesk-SemiBold.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0d1a31",
          color: "#eef2f8",
          fontFamily: "Hanken Grotesk",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 26, color: "#9fb4d4" }}>
          <div>{LOCATION[locale]}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Space Grotesk", fontSize: 92, fontWeight: 700, letterSpacing: -2.8, lineHeight: 1 }}>
            Guillermo
          </div>
          <div style={{ fontFamily: "Space Grotesk", fontSize: 92, fontWeight: 700, letterSpacing: -2.8, lineHeight: 1.05 }}>
            Albert García
          </div>
          <div style={{ marginTop: 28, fontSize: 38, fontWeight: 600, color: "#6ea6e6" }}>
            Backend-first Full Stack Developer
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#8794aa" }}>
          <div>guillermoalbert.dev</div>
          <div>Java · Spring · Angular</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Space Grotesk", data: display, style: "normal", weight: 700 },
        { name: "Hanken Grotesk", data: hanken, style: "normal", weight: 400 },
        { name: "Hanken Grotesk", data: hankenSemi, style: "normal", weight: 600 },
      ],
    }
  );
}
