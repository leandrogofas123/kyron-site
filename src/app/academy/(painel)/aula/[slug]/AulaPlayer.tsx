"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";

type Quiz = {
  id: number; notaMinima: number;
  perguntas: { id: number; enunciado: string; alternativas: { id: number; texto: string }[] }[];
};

type RespostaQuiz = { ok: boolean; nota?: number; aprovado?: boolean; motivo?: string };

/**
 * Player da aula. O texto já vem renderizado do servidor (children); aqui
 * ficam o vídeo, a barra de leitura, o botão de concluir e o quiz.
 */
export function AulaPlayer({
  aulaId, tipo, youtubeId, percentualInicial, segundosIniciais = 0, jaConcluida, quiz, proximaAula = null, xp,
  onHeartbeat, onConcluir, onResponderQuiz, children,
}: {
  aulaId: number;
  tipo: string;
  youtubeId: string | null;
  percentualInicial: number;
  /** Tempo já registrado: a contagem continua de onde parou, não volta a zero a cada visita. */
  segundosIniciais?: number;
  jaConcluida: boolean;
  quiz: Quiz | null;
  proximaAula?: { slug: string; titulo: string } | null;
  xp: number;
  onHeartbeat: (aulaId: number, segundos: number) => Promise<{ percentual: number }>;
  onConcluir: () => Promise<{ ok: boolean; xpGanho?: number; motivo?: string }>;
  onResponderQuiz: ((respostas: Record<number, number>) => Promise<RespostaQuiz>) | null;
  children?: React.ReactNode;
}) {
  const [percentual, setPercentual] = useState(percentualInicial);
  const [concluida, setConcluida] = useState(jaConcluida);
  const [xpGanho, setXpGanho] = useState<number | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [pend, start] = useTransition();
  const [leitura, setLeitura] = useState(0);
  const segundos = useRef(segundosIniciais);

  // Contagem do vídeo: só com a aula na tela (aba escondida não vale como "assistido").
  useEffect(() => {
    if (tipo !== "VIDEO" || concluida) return;
    const t = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      segundos.current += 15;
      onHeartbeat(aulaId, segundos.current).then((r) => setPercentual((p) => Math.max(p, r.percentual)));
    }, 15000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tipo, concluida, aulaId]);

  // Barra fina de leitura no topo, como no Livros do iPhone.
  useEffect(() => {
    function aoRolar() {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setLeitura(total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 100);
    }
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  function concluir() {
    setErro(null);
    start(async () => {
      const r = await onConcluir();
      if (r.ok) { setConcluida(true); setPercentual(100); setXpGanho(r.xpGanho ?? 0); }
      else setErro(r.motivo ?? "Não foi possível concluir.");
    });
  }

  const seguir = proximaAula ? (
    <Link href={`/academy/aula/${proximaAula.slug}`} className="ax-btn ax-btn-primary">
      Próxima aula <ArrowRight size={17} aria-hidden="true" />
    </Link>
  ) : (
    <Link href="/academy" className="ax-btn ax-btn-tinted">Voltar para Hoje</Link>
  );

  return (
    <>
      <div className="ax-reader-progress" aria-hidden="true"><i style={{ width: `${leitura}%` }} /></div>

      {tipo === "VIDEO" && youtubeId && (
        <div className="ax-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
            title="Vídeo da aula"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      {children}

      {tipo === "QUIZ" && quiz && onResponderQuiz ? (
        <QuizBloco quiz={quiz} concluida={concluida} onResponder={onResponderQuiz} onConcluida={() => setConcluida(true)} seguir={seguir} />
      ) : (
        <>
          {tipo === "VIDEO" && !concluida && (
            <div className="ax-meter">
              <span><i style={{ width: `${percentual}%` }} /></span>
              <small>{percentual}% assistido. O botão de concluir libera a partir de 90%.</small>
            </div>
          )}

          {erro && <p role="alert" className="ax-alert" style={{ marginTop: 16 }}>{erro}</p>}

          <div className="ax-done-bar">
            {concluida ? (
              <>
                <span className="ax-tile lg green" aria-hidden="true"><CheckCircle2 size={20} /></span>
                <span className="ax-footnote" role="status">
                  <b style={{ display: "block", color: "var(--ax-label)", fontSize: 17 }}>Aula concluída</b>
                  {xpGanho ? `+${xpGanho} XP somados ao seu nível.` : "Você já concluiu esta aula."}
                </span>
                {seguir}
              </>
            ) : (
              <>
                <span className="ax-footnote">Terminou? Marque como concluída e ganhe {xp} XP.</span>
                <button
                  type="button"
                  className="ax-btn ax-btn-primary"
                  disabled={pend || (tipo === "VIDEO" && percentual < 90)}
                  onClick={concluir}
                >
                  {pend ? "Salvando…" : "Concluir aula"}
                </button>
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}

function QuizBloco({
  quiz, concluida, onResponder, onConcluida, seguir,
}: {
  quiz: Quiz; concluida: boolean;
  onResponder: (respostas: Record<number, number>) => Promise<RespostaQuiz>;
  onConcluida: () => void;
  seguir: React.ReactNode;
}) {
  const [respostas, setRespostas] = useState<Record<number, number>>({});
  const [resultado, setResultado] = useState<{ nota: number; aprovado: boolean } | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [pend, start] = useTransition();

  if (concluida && !resultado) {
    return (
      <div className="ax-result" style={{ marginTop: 18 }}>
        <span className="ax-tile lg green" aria-hidden="true"><CheckCircle2 size={20} /></span>
        <b>Avaliação aprovada</b>
        <span className="ax-footnote">As perguntas desta avaliação voltam na sua Revisão do dia para fixar o conteúdo.</span>
        {seguir}
      </div>
    );
  }

  function enviar() {
    setErro(null);
    start(async () => {
      const r = await onResponder(respostas);
      if (!r.ok) { setErro(r.motivo ?? "Não foi possível enviar."); return; }
      setResultado({ nota: r.nota ?? 0, aprovado: !!r.aprovado });
      if (r.aprovado) onConcluida();
    });
  }

  const total = quiz.perguntas.length;
  const respondidas = Object.keys(respostas).length;

  return (
    <div className="ax-quiz">
      {quiz.perguntas.map((p, i) => (
        <fieldset key={p.id} className="ax-q" disabled={pend || Boolean(resultado?.aprovado)}>
          <legend><small>Pergunta {i + 1} de {total}</small>{p.enunciado}</legend>
          <div>
            {p.alternativas.map((a) => {
              const marcada = respostas[p.id] === a.id;
              return (
                <label key={a.id} className={`ax-opt${marcada ? " marcada" : ""}`}>
                  <input type="radio" name={`p-${p.id}`} checked={marcada} onChange={() => setRespostas((prev) => ({ ...prev, [p.id]: a.id }))} />
                  <span>{a.texto}</span>
                  <span className="ax-check" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      {resultado && (
        <div role="status" className="ax-result">
          <b>{resultado.aprovado ? `Aprovado com ${resultado.nota}%` : `${resultado.nota}%, quase lá`}</b>
          <span className="ax-footnote">
            {resultado.aprovado
              ? "Aula concluída. Estas perguntas voltam na sua Revisão do dia."
              : `A nota mínima é ${quiz.notaMinima}%. Revise a aula e tente de novo.`}
          </span>
          {resultado.aprovado && seguir}
        </div>
      )}
      {erro && <p role="alert" className="ax-alert">{erro}</p>}

      {!resultado?.aprovado && (
        <button type="button" className="ax-btn ax-btn-primary block" disabled={pend || respondidas < total} onClick={enviar}>
          {pend ? "Corrigindo…" : respondidas < total ? `Responda as ${total} perguntas` : "Ver resultado"}
        </button>
      )}
    </div>
  );
}
