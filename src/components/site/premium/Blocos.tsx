import type { ReactNode } from "react";

import { BotaoDemo } from "./BotaoDemo";
import { CAPACIDADES } from "./dados";

/** Fundo de tecnologia das aberturas: grade fina e brilho verde. */
export function FundoTec({ brilho = true }: { brilho?: boolean }) {
  return (
    <>
      <div className="pz-grade" aria-hidden="true" />
      {brilho && <div className="pz-brilho" aria-hidden="true" style={{ left: "50%", top: "-10%", width: "56rem", maxWidth: "100%", height: "28rem", transform: "translateX(-50%)" }} />}
    </>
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

export function Cabeca({ kicker, titulo, sub, esquerda = false, lado }: { kicker?: string; titulo: ReactNode; sub?: ReactNode; esquerda?: boolean; lado?: ReactNode }) {
  const corpo = (
    <div className={esquerda || lado ? "pz-head-left" : "pz-head"} data-revela="">
      {kicker && <p className="pz-kicker">{kicker}</p>}
      <h2 className="pz-h2">{titulo}</h2>
      {sub && <p className="pz-sub">{sub}</p>}
    </div>
  );
  if (!lado) return corpo;
  return <div className="pz-head-linha">{corpo}<div data-revela="">{lado}</div></div>;
}

export function Faq({ itens }: { itens: readonly { p: string; r: string }[] }) {
  return (
    <div className="pz-faq" data-revela="">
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
      <FundoTec />
      <div className="pz-wrap pz-center">
        <p className="pz-kicker">Próximo passo</p>
        <h2 className="pz-h2">{titulo}</h2>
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
      <FundoTec />
      <div className="pz-wrap" style={{ position: "relative" }}>
        <p className="pz-kicker pz-entra">{kicker}</p>
        <h1 className="pz-h1 pz-h1-pagina pz-entra" style={{ animationDelay: ".06s" }}>{titulo}</h1>
        <p className="pz-lede pz-entra" style={{ animationDelay: ".12s" }}>{lede}</p>
        <div className="pz-actions pz-entra" style={{ animationDelay: ".18s" }}>
          <BotaoDemo origem={origem} />
          {extra}
        </div>
      </div>
    </section>
  );
}
