import Link from "next/link";

import { KyronLogo } from "@/components/marca/KyronLogo";

import "./auth.css";

/**
 * Conteúdo do painel da marca: muda por segmento (Academy, ERP, área do
 * cliente), o formato é sempre o mesmo do login do app.kyroncompany.com.
 */
export type SegmentoAuth = {
  /** Linha monoespaçada abaixo da logo. */
  local: string;
  /** Título grande. `destaque` sai em Neon Volt, no fim da frase. */
  titulo: string;
  destaque: string;
  texto: string;
  /** Três pontos numerados 01, 02, 03. */
  pontos: [string, string, string];
  /** Rótulo acima do título do formulário ("Acesso da equipe"). */
  rotulo: string;
  /** Linha do rodapé do formulário. */
  rodape: string;
};

/**
 * Moldura única das telas de acesso da Kyron (mesmo desenho do
 * components/auth-frame.tsx do app). À esquerda, a marca e a proposta do
 * segmento; à direita, o formulário. No celular fica só o formulário, com a
 * logo em cima. A logo leva de volta ao site.
 */
export function AuthFrame({
  segmento,
  titulo,
  subtitulo,
  children,
}: {
  segmento: SegmentoAuth;
  titulo: string;
  subtitulo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="kauth">
      <div className="kauth-brand">
        <div aria-hidden className="kauth-grid" />
        <div aria-hidden className="kauth-glow kauth-glow--1" />
        <div aria-hidden className="kauth-glow kauth-glow--2" />

        <Link href="/" className="kauth-logo" aria-label="Kyron Company, voltar ao site">
          <KyronLogo variante="frase" tom="sobreEscuro" />
        </Link>
        <div className="kauth-kicker">{segmento.local}</div>

        <div className="kauth-pitch">
          <h2 className="kauth-h2">
            {segmento.titulo} <em>{segmento.destaque}</em>
          </h2>
          <p className="kauth-lead">{segmento.texto}</p>
          <ul className="kauth-points">
            {segmento.pontos.map((p, i) => (
              <li key={p}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <main className="kauth-main">
        <div className="kauth-box">
          <Link href="/" className="kauth-mobile-logo" aria-label="Kyron Company, voltar ao site">
            <KyronLogo tom="sobreEscuro" />
          </Link>
          <div className="kauth-kicker">{segmento.rotulo}</div>
          <h1 className="kauth-h1">{titulo}</h1>
          <p className="kauth-sub">{subtitulo}</p>
          {children}
        </div>
        <p className="kauth-kicker kauth-foot">{segmento.rodape}</p>
      </main>
    </div>
  );
}
