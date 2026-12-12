/** Abre a folha "Solicitar demonstração" de qualquer ponto do site. */
export const EVENTO_DEMO = "kyron:demo";

export function abrirDemo(origem: string, prioridade?: string) {
  window.dispatchEvent(new CustomEvent(EVENTO_DEMO, { detail: { origem, prioridade } }));
}
