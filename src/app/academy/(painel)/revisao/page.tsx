import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Repeat2 } from "lucide-react";

import { VoltarLink } from "@/components/academy/VoltarLink";
import { acaoResponderRevisao } from "@/lib/academy/aluno-acoes";
import { getRevisaoDoDia } from "@/lib/academy/progresso";
import { guardaAcademy } from "@/lib/auth/areas";
import { RevisaoBloco } from "./RevisaoBloco";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Revisão do dia" };

/**
 * Revisão do dia: 3 perguntas de aulas que o aluno já concluiu, uma vez por
 * dia. Lembrar em dias diferentes é o que faz o conteúdo ficar — e leva
 * menos de 2 minutos, o tamanho que cabe entre um cliente e outro na loja.
 */
export default async function RevisaoPage() {
  const usuario = await guardaAcademy(); // aprovado já garantido pelo layout (painel)
  const revisao = await getRevisaoDoDia(usuario.id);

  return (
    <div style={{ maxWidth: 760 }}>
      <VoltarLink href="/academy" label="Início" />
      <div className="academy-welcome">
        <div>
          <p className="academy-eyebrow blue"><i /> 2 MINUTOS POR DIA</p>
          <h1>Revisão do dia</h1>
          <p>Três perguntas do que você já estudou. Relembrar em dias diferentes é o que faz o conteúdo ficar.</p>
        </div>
      </div>

      {revisao.feitaHoje ? (
        <section className="academy-panel academy-revisao-fim">
          <span className="academy-revisao-icone ok"><CheckCircle2 size={26} /></span>
          <h2>Revisão de hoje feita</h2>
          <p>
            {revisao.acertosHoje !== null ? `Você acertou ${revisao.acertosHoje} e ganhou ${revisao.xpHoje ?? 0} XP. ` : ""}
            Amanhã tem três perguntas novas.
          </p>
          <Link href="/academy/trilhas" className="academy-secondary">Continuar estudando <ArrowRight size={15} /></Link>
        </section>
      ) : revisao.perguntas.length === 0 ? (
        <section className="academy-panel academy-revisao-fim">
          <span className="academy-revisao-icone"><Repeat2 size={26} /></span>
          <h2>Sua revisão começa depois da primeira avaliação</h2>
          <p>Conclua uma aula com perguntas e, a partir do dia seguinte, ela volta aqui para você fixar o conteúdo.</p>
          <Link href="/academy/trilhas" className="academy-primary"><BookOpen size={15} /> Ver trilhas</Link>
        </section>
      ) : (
        <RevisaoBloco perguntas={revisao.perguntas} onResponder={acaoResponderRevisao} />
      )}
    </div>
  );
}
