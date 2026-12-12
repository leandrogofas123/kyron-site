import type { ReactNode } from "react";

import { BotaoDemo } from "./BotaoDemo";
import { CAPACIDADES } from "./dados";

/** Título que entra palavra por palavra (o único movimento de abertura). */
export function TituloAnimado({ texto, className = "pz-h1" }: { texto: string; className?: string }) {
  return (
    <h1 className={className} aria-label={texto}>
      {texto.split(" ").map((p, i) => (
        <span key={i} aria-hidden="true">
          <span className="pz-palavra" style={{ animationDelay: `${0.08 + i * 0.06}s` }}>{p}</span>{" "}
        </span>
      ))}
    </h1>
  );
}

export function Faixa() {
  const itens = [...CAPACIDADES, ...CAPACIDADES];
  return (
    <div className="pz-marquee" aria-label={`O que a Kyron entrega: ${CAPACIDADES.join(", ")}`}>
      <div className="pz-marquee-trilho" aria-hidden="true">
        {itens.map((c, i) => <span key={i}>{c}</span>)}
      </div>
    </div>
  );
}

export function Cabeca({ kicker, titulo, sub, esquerda = false }: { kicker?: string; titulo: ReactNode; sub?: ReactNode; esquerda?: boolean }) {
  return (
    <div className={esquerda ? "pz-head-left" : "pz-head"}>
      {kicker && <p className="pz-kicker">{kicker}</p>}
      <h2 className="pz-h2">{titulo}</h2>
      {sub && <p className="pz-sub" style={esquerda ? undefined : { marginLeft: "auto", marginRight: "auto" }}>{sub}</p>}
    </div>
  );
}

export function Faq({ itens }: { itens: readonly { p: string; r: string }[] }) {
  return (
    <div className="pz-faq">
      {itens.map((i) => (
        <details key={i.p}>
          <summary>{i.p}</summary>
          <p>{i.r}</p>
        </details>
      ))}
    </div>
  );
}

export function Fecho({ titulo, sub, origem, segundo }: { titulo: string; sub: string; origem: string; segundo?: { href: string; label: string } }) {
  return (
    <section className="pz-final">
      <div className="pz-wrap pz-center">
        <h2 className="pz-h2" style={{ maxWidth: "16ch", margin: "0 auto" }}>{titulo}</h2>
        <p className="pz-sub">{sub}</p>
        <div className="pz-actions">
          <BotaoDemo origem={origem} />
          {segundo && <a className="pz-btn pz-btn-glass" href={segundo.href}>{segundo.label}</a>}
        </div>
      </div>
    </section>
  );
}

export function HeroPagina({ kicker, titulo, lede, origem, extra }: { kicker: string; titulo: string; lede: string; origem: string; extra?: ReactNode }) {
  return (
    <section className="pz-hero">
      <div className="pz-wrap">
        <p className="pz-kicker">{kicker}</p>
        <TituloAnimado texto={titulo} className="pz-h1 pz-h1-pagina" />
        <p className="pz-lede">{lede}</p>
        <div className="pz-actions">
          <BotaoDemo origem={origem} />
          {extra}
        </div>
      </div>
    </section>
  );
}
