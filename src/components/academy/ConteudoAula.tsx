import { Lightbulb } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Transforma o texto da aula (escrito no ERP como texto simples) em leitura
 * no estilo do iOS: parágrafos, listas com "•", listas numeradas "1.",
 * títulos em CAIXA ALTA viram subtítulos, e o bloco "NA PRÁTICA" (ou
 * "PROMPT PRONTO") vira um destaque para fazer depois da leitura.
 * Nada de HTML vindo do banco: só texto, sem risco de script.
 */
const DESTAQUES = /^(NA PRÁTICA|NA PRATICA|PROMPT PRONTO|EXERCÍCIO|EXERCICIO|DESAFIO|ROTEIRO DA AULA)$/;

const ROTULO = /^[A-ZÁÉÍÓÚÂÊÔÃÕÇ][A-ZÁÉÍÓÚÂÊÔÃÕÇ .]{2,30}( — |: )/;

function ehTitulo(linha: string) {
  const t = linha.trim();
  return t.length > 2 && t.length <= 48 && t === t.toLocaleUpperCase("pt-BR") && /[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/.test(t) && !/^[•\-\d]/.test(t);
}

function negrito(texto: string): ReactNode[] {
  // "PALAVRA — resto" ou "PALAVRA: resto" em caixa alta no começo vira negrito.
  const m = texto.match(/^([A-ZÁÉÍÓÚÂÊÔÃÕÇ][A-ZÁÉÍÓÚÂÊÔÃÕÇ ]{2,30})( — |: )(.*)$/);
  if (m) return [<strong key="b">{m[1].charAt(0) + m[1].slice(1).toLocaleLowerCase("pt-BR")}</strong>, m[2], m[3]];
  return [texto];
}

type Bloco =
  | { tipo: "p"; texto: string }
  | { tipo: "ul"; itens: string[] }
  | { tipo: "ol"; itens: string[] }
  | { tipo: "h"; texto: string }
  | { tipo: "destaque"; titulo: string; blocos: Bloco[] };

function analisar(texto: string): Bloco[] {
  const blocos: Bloco[] = [];
  let destaque: { tipo: "destaque"; titulo: string; blocos: Bloco[] } | null = null;
  const alvo = () => (destaque ? destaque.blocos : blocos);

  for (const bruto of texto.replace(/\r/g, "").split(/\n{2,}/)) {
    const linhas = bruto.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!linhas.length) continue;
    let i = 0;
    if (DESTAQUES.test(linhas[0])) {
      destaque = { tipo: "destaque", titulo: linhas[0], blocos: [] };
      blocos.push(destaque);
      i = 1;
    } else if (ehTitulo(linhas[0])) {
      destaque = null;
      alvo().push({ tipo: "h", texto: linhas[0] });
      i = 1;
    }
    const resto = linhas.slice(i);
    const fechaDestaque = i === 1 && destaque !== null && destaque.titulo === linhas[0];
    if (!resto.length) continue;
    if (resto.every((l) => /^[•\-–]\s?/.test(l))) {
      alvo().push({ tipo: "ul", itens: resto.map((l) => l.replace(/^[•\-–]\s?/, "")) });
    } else if (resto.every((l) => /^\d+[.)]\s/.test(l))) {
      alvo().push({ tipo: "ol", itens: resto.map((l) => l.replace(/^\d+[.)]\s/, "")) });
    } else {
      // Parágrafo seguido de lista na mesma "estrofe" (ex.: "Regras:\n• a\n• b").
      const primeiraLista = resto.findIndex((l) => /^[•\-–]\s?/.test(l));
      if (primeiraLista > 0 && resto.slice(primeiraLista).every((l) => /^[•\-–]\s?/.test(l))) {
        alvo().push({ tipo: "p", texto: resto.slice(0, primeiraLista).join(" ") });
        alvo().push({ tipo: "ul", itens: resto.slice(primeiraLista).map((l) => l.replace(/^[•\-–]\s?/, "")) });
      } else if (resto.length > 1 && resto.every((l) => ROTULO.test(l))) {
        // "CONTEXTO — ...", "TAREFA — ...": cada linha é um item com rótulo, um parágrafo por linha.
        for (const l of resto) alvo().push({ tipo: "p", texto: l });
      } else {
        alvo().push({ tipo: "p", texto: resto.join(" ") });
      }
    }
    // O destaque vale só para a "estrofe" em que aparece: o texto seguinte volta ao corpo da aula.
    if (fechaDestaque) destaque = null;
  }
  return blocos;
}

function Render({ blocos }: { blocos: Bloco[] }) {
  return (
    <>
      {blocos.map((b, i) => {
        if (b.tipo === "p") return <p key={i}>{negrito(b.texto)}</p>;
        if (b.tipo === "h") return <h3 key={i}>{b.texto.charAt(0) + b.texto.slice(1).toLocaleLowerCase("pt-BR")}</h3>;
        if (b.tipo === "ul" || b.tipo === "ol") {
          const Lista = b.tipo;
          return <Lista key={i}>{b.itens.map((t, k) => <li key={k}>{negrito(t)}</li>)}</Lista>;
        }
        return (
          <aside key={i} className="ax-callout">
            <span className="ax-tile tint" aria-hidden="true"><Lightbulb size={16} /></span>
            <div>
              <h4>{b.titulo.charAt(0) + b.titulo.slice(1).toLocaleLowerCase("pt-BR")}</h4>
              <Render blocos={b.blocos} />
            </div>
          </aside>
        );
      })}
    </>
  );
}

export function ConteudoAula({ texto }: { texto: string }) {
  return <div className="ax-prose"><Render blocos={analisar(texto)} /></div>;
}
