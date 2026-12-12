import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, Lock, Sparkles } from "lucide-react";

import { ConteudoAula } from "@/components/academy/ConteudoAula";
import { VoltarLink } from "@/components/academy/VoltarLink";
import { getAulaAluno } from "@/lib/academy/aluno-dados";
import { acaoConcluirAula, acaoHeartbeat, acaoResponderQuiz } from "@/lib/academy/aluno-acoes";
import { guardaAcademy } from "@/lib/auth/areas";
import { AulaPlayer } from "./AulaPlayer";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: slug.replace(/-/g, " ") };
}

export default async function AppAulaPage({ params }: Props) {
  const usuario = await guardaAcademy(); // aprovado já garantido pelo layout (painel)
  const { slug } = await params;

  const aula = await getAulaAluno(slug, usuario.id);
  if (!aula) notFound();

  const concluir = acaoConcluirAula.bind(null, aula.id, aula.trilha.slug);
  const heartbeat = acaoHeartbeat;
  const responderQuiz = aula.quiz ? acaoResponderQuiz.bind(null, aula.quiz.id, aula.trilha.slug) : null;
  const ehQuiz = aula.tipo === "QUIZ";

  return (
    <article className="ax-reader ax-enter">
      <VoltarLink href={`/academy/trilhas/${aula.trilha.slug}`} label={aula.trilha.nome} />

      <header style={{ margin: "14px 0 22px" }}>
        <p className="ax-subhead" style={{ color: "var(--ax-tint)" }}>{aula.modulo.nome}</p>
        <h1 className="ax-large-title" style={{ marginTop: 4 }}>{aula.titulo}</h1>
        {aula.resumo && <p className="ax-body" style={{ color: "var(--ax-label-2)", marginTop: 8 }}>{aula.resumo}</p>}
        <div className="ax-lesson-meta">
          <span className="ax-chip"><Clock size={13} aria-hidden="true" /> {aula.duracaoMin ?? 5} min</span>
          <span className="ax-chip"><Sparkles size={13} aria-hidden="true" /> {aula.xp} XP</span>
          {ehQuiz && aula.quiz && <span className="ax-chip">{aula.quiz.perguntas.length} perguntas</span>}
        </div>
      </header>

      {aula.bloqueadaPor ? (
        <div className="ax-lock">
          <span className="ax-tile lg gray" aria-hidden="true"><Lock size={20} /></span>
          <p>Conclua <b>{aula.bloqueadaPor.titulo}</b> antes desta aula.</p>
        </div>
      ) : (
        <AulaPlayer
          aulaId={aula.id}
          tipo={aula.tipo}
          youtubeId={aula.youtubeId}
          percentualInicial={aula.progresso?.percentual ?? 0}
          segundosIniciais={aula.progresso?.segundosAssistidos ?? 0}
          proximaAula={aula.proximaAula}
          jaConcluida={aula.progresso?.status === "CONCLUIDA"}
          quiz={aula.quiz}
          xp={aula.xp}
          onHeartbeat={heartbeat}
          onConcluir={concluir}
          // Só server actions podem ir para o componente cliente: uma função
          // comum aqui derrubava (erro 500) toda aula sem quiz.
          onResponderQuiz={responderQuiz}
        >
          {aula.conteudoMd ? <ConteudoAula texto={aula.conteudoMd} /> : null}
        </AulaPlayer>
      )}
    </article>
  );
}
