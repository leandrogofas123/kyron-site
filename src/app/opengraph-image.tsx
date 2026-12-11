import { ImageResponse } from "next/og";

/*
 * Imagem de compartilhamento padrão (WhatsApp, Instagram, buscadores).
 * Convenção do Next: este arquivo vira a og:image e a twitter:image de todas
 * as rotas que não definirem a sua própria. Sem ela, o link compartilhado
 * aparece "sem foto" — um dos furos de SEO/marketing do site.
 *
 * Autocontida: sem fontes externas nem imagens remotas (renderiza no build/edge).
 */

export const alt =
  "Kyron Company — Sistemas sob medida, CRM e atendimento com IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          backgroundColor: "#112820",
          backgroundImage:
            "radial-gradient(circle at 50% 20%, rgba(124,255,0,0.30), transparent 62%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 150,
            fontWeight: 800,
            letterSpacing: 16,
            color: "#f4f6ef",
          }}
        >
          KYRON
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 6,
            fontSize: 34,
            letterSpacing: 28,
            color: "#7cff00",
          }}
        >
          COMPANY
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 52,
            fontSize: 32,
            color: "#c8d5ce",
          }}
        >
          CRM · Atendimento com IA · Gestão · Academy
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 24,
            color: "#95aea1",
          }}
        >
          Santa Cruz do Sul · RS · todo o Brasil
        </div>
      </div>
    ),
    { ...size },
  );
}
