"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";

import type { PerguntaRevisao, ResultadoRevisao } from "@/lib/academy/progresso";

export function RevisaoBloco({
  perguntas, onResponder,
}: {
  perguntas: PerguntaRevisao[];
  onResponder: (respostas: Record<number, number>) => Promise<ResultadoRevisao>;
}) {
  const [respostas, setRespostas] = useState<Record<number, number>>({});
  const [resultado, setResultado] = useState<Extract<ResultadoRevisao, { ok: true }> | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [pend, start] = useTransition();

  const gabarito = new Map(resultado?.gabarito.map((g) => [g.perguntaId, g]) ?? []);
  const completo = perguntas.every((p) => respostas[p.id] !== undefined);

  function enviar() {
    setErro(null);
    start(async () => {
      const r = await onResponder(respostas);
      if (r.ok) setResultado(r);
      else setErro(r.motivo);
    });
  }

  return (
    <div className="academy-revisao">
      {perguntas.map((p, i) => {
        const g = gabarito.get(p.id);
        return (
          <fieldset key={p.id} className="academy-revisao-pergunta" disabled={Boolean(resultado) || pend}>
            <legend>
              <small>Pergunta {i + 1} de {perguntas.length} · da aula “{p.aula.titulo}”</small>
              <span>{p.enunciado}</span>
            </legend>
            <div className="academy-revisao-opcoes">
              {p.alternativas.map((a) => {
                const marcada = respostas[p.id] === a.id;
                const estado = g ? (a.id === g.corretaId ? "certa" : marcada ? "errada" : "") : marcada ? "marcada" : "";
                return (
                  <label key={a.id} className={`academy-revisao-opcao ${estado}`}>
                    <input
                      type="radio" name={`r-${p.id}`} checked={marcada}
                      onChange={() => setRespostas((prev) => ({ ...prev, [p.id]: a.id }))}
                    />
                    <span>{a.texto}</span>
                    {g && a.id === g.corretaId && <CheckCircle2 size={16} aria-label="Resposta certa" />}
                    {g && marcada && a.id !== g.corretaId && <XCircle size={16} aria-label="Sua resposta" />}
                  </label>
                );
              })}
            </div>
            {g && !g.acertou && (
              <Link href={`/academy/aula/${p.aula.slug}`} className="academy-revisao-rever">
                Rever a aula <ArrowRight size={13} />
              </Link>
            )}
          </fieldset>
        );
      })}

      {erro && <p role="alert" className="academy-login-alert">{erro}</p>}

      {resultado ? (
        <div role="status" className="academy-panel academy-revisao-resultado">
          <b>{resultado.acertos} de {resultado.total} certas · +{resultado.xpGanho} XP</b>
          <span>{resultado.acertos === resultado.total ? "Gabaritou. Sua sequência de hoje está garantida." : "Sua sequência de hoje está garantida. Amanhã tem três perguntas novas."}</span>
          <Link href="/academy" className="academy-secondary">Voltar ao início <ArrowRight size={15} /></Link>
        </div>
      ) : (
        <button type="button" className="academy-primary" disabled={pend || !completo} onClick={enviar} style={{ border: "none", cursor: "pointer", alignSelf: "flex-start" }}>
          {pend ? "Corrigindo…" : "Ver resultado"}
        </button>
      )}
    </div>
  );
}
