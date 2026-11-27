import { ImageResponse } from "next/og";

import { siteConfig } from "@/constants/site";

export const alt = `${siteConfig.author}, ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const headline = "Do problema à solução,";
const emphasis = "de ponta a ponta.";

/**
 * Baixa só os glifos necessários da Fraunces (gerado no build).
 * Se a rede falhar, a imagem usa a fonte padrão do next/og.
 */
async function loadFraunces(text: string, italic: boolean) {
  try {
    const family = italic
      ? "Fraunces:ital,wght@1,400"
      : "Fraunces:ital,wght@0,400";
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`,
      )
    ).text();
    const url = css.match(
      /src: url\((.+?)\) format\('(opentype|truetype)'\)/,
    )?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [regular, italic] = await Promise.all([
    loadFraunces(`${siteConfig.author}${headline}`, false),
    loadFraunces(emphasis, true),
  ]);

  const fonts = [
    regular && {
      name: "Fraunces",
      data: regular,
      style: "normal" as const,
      weight: 400 as const,
    },
    italic && {
      name: "Fraunces",
      data: italic,
      style: "italic" as const,
      weight: 400 as const,
    },
  ].filter((font) => font !== null);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px 88px",
        color: "#e9edf5",
        backgroundColor: "#0b1224",
      }}
    >
      <div style={{ display: "flex", fontSize: 34, fontFamily: "Fraunces" }}>
        {siteConfig.author}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontFamily: "Fraunces",
          fontSize: 86,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
        }}
      >
        <div style={{ display: "flex" }}>{headline}</div>
        <div
          style={{
            display: "flex",
            fontStyle: "italic",
            borderBottom: "5px solid #7fb0ff",
            paddingBottom: 6,
            alignSelf: "flex-start",
          }}
        >
          {emphasis}
        </div>
      </div>

      <div style={{ display: "flex", fontSize: 28, color: "#9aa5bd" }}>
        {siteConfig.role} · React, Next.js e C#/.NET · {siteConfig.location}
      </div>
    </div>,
    { ...size, fonts },
  );
}
