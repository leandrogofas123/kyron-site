"use client";

import type { ReactNode } from "react";

import { abrirDemo } from "./demo-evento";

/** Botão que abre a folha de demonstração. Sem JavaScript, leva a /contato. */
export function BotaoDemo({
  children = "Solicitar demonstração",
  origem,
  prioridade,
  variante = "primary",
}: {
  children?: ReactNode;
  origem: string;
  prioridade?: string;
  variante?: "primary" | "glass";
}) {
  return (
    <a
      href="/contato"
      className={`pz-btn pz-btn-${variante}`}
      onClick={(e) => { e.preventDefault(); abrirDemo(origem, prioridade); }}
    >
      {children}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    </a>
  );
}
