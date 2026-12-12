"use client";

import { useEffect, useRef, useState } from "react";

import { EVENTO_DEMO } from "./demo-evento";
import { FormDemo } from "./FormDemo";

/**
 * Folha "Solicitar demonstração", no formato das folhas do iOS: sobe de baixo
 * no celular e aparece no centro no computador. Qualquer botão do site abre
 * com abrirDemo(); Esc, o véu ou o X fecham e o foco volta para onde estava.
 */
export function FolhaDemo({ numero }: { numero: string }) {
  const [aberta, setAberta] = useState(false);
  const [detalhe, setDetalhe] = useState<{ origem?: string; prioridade?: string }>({});
  const [chave, setChave] = useState(0);
  const folha = useRef<HTMLDivElement>(null);
  const anterior = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const abrir = (e: Event) => {
      anterior.current = document.activeElement as HTMLElement | null;
      setDetalhe((e as CustomEvent).detail ?? {});
      setChave((k) => k + 1);
      setAberta(true);
    };
    window.addEventListener(EVENTO_DEMO, abrir);
    return () => window.removeEventListener(EVENTO_DEMO, abrir);
  }, []);

  useEffect(() => {
    if (!aberta) return;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => folha.current?.querySelector<HTMLInputElement>("input")?.focus(), 350);
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") fechar(); };
    document.addEventListener("keydown", tecla);
    return () => { window.clearTimeout(t); document.body.style.overflow = ""; document.removeEventListener("keydown", tecla); };
  }, [aberta]);

  function fechar() {
    setAberta(false);
    anterior.current?.focus?.();
  }

  return (
    <div className="pz">
      <div className={`pz-folha-veu${aberta ? " on" : ""}`} onClick={fechar} aria-hidden="true" />
      <div
        ref={folha}
        className={`pz-folha${aberta ? " on" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pz-folha-titulo"
        inert={!aberta}
        aria-hidden={!aberta}
      >
        <div className="pz-folha-alca" aria-hidden="true" />
        <div className="pz-folha-topo">
          <h2 id="pz-folha-titulo">Veja o sistema com o cenário da sua empresa.</h2>
          <button type="button" className="pz-redondo" onClick={fechar} aria-label="Fechar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <p>Sem compromisso. Você sai da conversa com o diagnóstico de onde a sua venda vaza.</p>
        <FormDemo key={chave} numero={numero} prioridadeInicial={detalhe.prioridade} origem={detalhe.origem} />
      </div>
    </div>
  );
}
