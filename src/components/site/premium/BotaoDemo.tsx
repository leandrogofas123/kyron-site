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
    </a>
  );
}
