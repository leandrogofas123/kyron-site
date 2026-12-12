import {
  ArrowRight, Award, BookOpen, CheckCircle2, ChevronRight, Library, Play, Repeat2, Sparkles, Trophy,
} from "lucide-react";
import Link from "next/link";

import { AneisAtividade, MiniAnel } from "@/components/academy/AneisAtividade";
import {
  getMateriaisAluno, getNovidadesAluno, getPerfilAluno, getResumoHojeAluno, getTrilhasAluno, type NovidadeAluno,
} from "@/lib/academy/aluno-dados";
import { getRevisaoDoDia } from "@/lib/academy/progresso";
import { FUSO_ACADEMY } from "@/lib/academy/regras-puras";
import { guardaAcademy } from "@/lib/auth/areas";

export const dynamic = "force-dynamic";

type TrilhaCard = Awaited<ReturnType<typeof getTrilhasAluno>>[number];

const dataHoje = () =>
  new Intl.DateTimeFormat("pt-BR", { timeZone: FUSO_ACADEMY, weekday: "long", day: "numeric", month: "long" }).format(new Date());

/**
 * "Hoje" — a tela de entrada da Academy, no espírito do resumo do app Fitness:
 * três anéis dizem em um olhar como o aluno está (aprender, evoluir,
 * constância), e logo abaixo vem a única próxima ação que importa.
 */
export default async function AcademyHojePage() {
  const usuario = await guardaAcademy(); // aprovado já garantido pelo layout (painel)

  const [trilhas, materiais, novidades, perfil, revisao, resumo] = await Promise.all([
    getTrilhasAluno(usuario.id), getMateriaisAluno(), getNovidadesAluno(4), getPerfilAluno(usuario.id),
    getRevisaoDoDia(usuario.id), getResumoHojeAluno(usuario.id),
  ]);
  const primeiroNome = usuario.nome.split(" ")[0] || usuario.nome;
  const aulasTotal = trilhas.reduce((soma, t) => soma + t.totalAulas, 0);
  const aulasFeitas = trilhas.reduce((soma, t) => soma + t.aulasConcluidas, 0);
  const { proximoNivel } = perfil;
  const pAprender = aulasTotal ? aulasFeitas / aulasTotal : 0;
  const pEvoluir = proximoNivel.percentual / 100;
  const pConstancia = Math.min(1, perfil.streakDias / 7);

  const emAndamento = trilhas.find((t) => t.percentual > 0 && t.percentual < 100 && t.proximaAulaSlug);
  const naoComecada = trilhas.find((t) => t.percentual === 0 && t.proximaAulaSlug);
  const proxima = emAndamento ?? naoComecada ?? null;

  return (
    <div className="ax-enter">
      <header className="ax-today-head">
        <div>
          <span className="ax-date">{dataHoje()}</span>
          <h1 className="ax-large-title">Olá, {primeiroNome}</h1>
        </div>
      </header>

      <section className="ax-summary" aria-label="Seu resumo">
        <AneisAtividade
          valores={[pAprender, pEvoluir, pConstancia]}
          rotulo={`Aprender ${Math.round(pAprender * 100)}%, evoluir ${proximoNivel.percentual}%, constância ${perfil.streakDias} de 7 dias`}
        />
        <div className="ax-legend">
          <div className="l1">
            <small>Aprender</small>
            <b>{aulasFeitas}<em>/{aulasTotal || 0}</em></b>
            <span>{aulasTotal ? "aulas concluídas" : "trilhas em preparação"}</span>
          </div>
          <div className="l2">
            <small>Evoluir</small>
            <b>{perfil.xpTotal}<em> XP</em></b>
            <span>{proximoNivel.proximo ? `${perfil.nivel}, faltam ${proximoNivel.faltam} para ${proximoNivel.proximo}` : `${perfil.nivel}, nível máximo`}</span>
          </div>
          <div className="l3">
            <small>Constância</small>
            <b>{perfil.streakDias}<em>/7</em></b>
            <span>{perfil.streakDias === 1 ? "dia seguido" : "dias seguidos"}</span>
          </div>
        </div>
        <div className="ax-week">
          <span className="ax-footnote">{perfil.streakDias > 0 ? "Estude hoje para manter a sequência." : "Uma aula ou a revisão de hoje começa sua sequência."}</span>
          <div className="ax-week-days" aria-label="Seus dias de estudo nos últimos 7 dias">
            {resumo.semana.map((d) => (
              <span key={d.chave} className={`ax-week-day${d.estudou ? " on" : ""}${d.hoje ? " today" : ""}`} title={d.estudou ? "Estudou" : "Sem estudo"}>
                <i aria-hidden="true" />{d.letra}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Continuar alvo={proxima} />

      <RevisaoCard revisao={revisao} />

      <section className="ax-widgets" aria-label="Atalhos">
        <Link href="/academy/progresso" className="ax-widget">
          <span className="ax-widget-top">Nível <span className="ax-tile orange" aria-hidden="true"><Trophy size={15} /></span></span>
          <b>{perfil.nivel}</b>
          <small>{proximoNivel.proximo ? `${proximoNivel.percentual}% do caminho até ${proximoNivel.proximo}` : "Você chegou ao topo"}</small>
        </Link>
        <Link href="/academy/certificados" className={`ax-widget${resumo.certificados > 0 ? " done" : ""}`}>
          <span className="ax-widget-top">Certificados <span className="ax-tile yellow" aria-hidden="true"><Award size={15} /></span></span>
          <b>{resumo.certificados}</b>
          <small>{resumo.certificados ? "emitidos, com código de validação" : "O primeiro vem ao concluir uma trilha"}</small>
        </Link>
        <Link href="/academy/conquistas" className="ax-widget">
          <span className="ax-widget-top">Conquistas <span className="ax-tile purple" aria-hidden="true"><Sparkles size={15} /></span></span>
          <b>{resumo.conquistas}<span className="ax-caption"> de {resumo.conquistasTotal}</span></b>
          <small>Medalhas por constância e desempenho</small>
        </Link>
        <Link href="/academy/biblioteca" className="ax-widget">
          <span className="ax-widget-top">Biblioteca <span className="ax-tile teal" aria-hidden="true"><Library size={15} /></span></span>
          <b>{materiais.length}</b>
          <small>{materiais.length === 1 ? "material para consultar" : "materiais para consultar"}</small>
        </Link>
      </section>

      <section className="ax-section">
        <div className="ax-section-head">
          <h2 className="ax-title-2">Suas trilhas</h2>
          <Link href="/academy/trilhas" className="ax-link">Ver todas <ChevronRight size={18} aria-hidden="true" /></Link>
        </div>
        {trilhas.length === 0 ? (
          <div className="ax-empty">
            <span className="ax-tile lg green" aria-hidden="true"><BookOpen size={20} /></span>
            <b>As trilhas do seu cargo estão chegando</b>
            <span>Assim que a primeira for liberada, ela aparece aqui com a primeira aula pronta.</span>
          </div>
        ) : (
          <div className="ax-shelf">
            {trilhas.map((t) => <Trilha key={t.id} trilha={t} />)}
          </div>
        )}
      </section>

      <section className="ax-section">
        <div className="ax-section-head">
          <h2 className="ax-title-2">Novidades</h2>
          <Link href="/academy/novidades" className="ax-link">Ver todas <ChevronRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="ax-group">
          {novidades.map((item) => <Novidade key={item.id} item={item} />)}
          {!novidades.length && (
            <div className="ax-row no-icon"><div className="ax-row-text"><small>Os primeiros conteúdos aparecem aqui assim que forem publicados.</small></div></div>
          )}
        </div>
      </section>
    </div>
  );
}

function Continuar({ alvo }: { alvo: TrilhaCard | null }) {
  if (!alvo?.proximaAulaSlug) {
    return (
      <section className="ax-hero" style={{ ["--ax-hero" as string]: "#7cff00" }}>
        <div className="ax-hero-art" aria-hidden="true" />
        <span className="ax-hero-glyph" aria-hidden="true">K</span>
        <span className="ax-hero-kicker">Sua jornada começa aqui</span>
        <h2>As trilhas do seu cargo estão sendo preparadas</h2>
        <p>Enquanto isso, explore a biblioteca e as novidades. A primeira aula aparece neste cartão.</p>
        <div className="ax-hero-foot"><Link href="/academy/trilhas" className="ax-btn ax-btn-primary">Ver trilhas</Link></div>
      </section>
    );
  }
  const iniciando = alvo.percentual === 0;
  return (
    <Link href={`/academy/aula/${alvo.proximaAulaSlug}`} className="ax-hero" style={{ ["--ax-hero" as string]: alvo.corHex ?? "#7cff00" }}>
      <div className="ax-hero-art" aria-hidden="true" />
      <span className="ax-hero-glyph" aria-hidden="true">{alvo.nivel}</span>
      <span className="ax-hero-kicker">{iniciando ? "Comece por aqui" : "Continue de onde parou"}: {alvo.nome}</span>
      <h2>{alvo.proximaAulaTitulo}</h2>
      <p>Uma aula curta, com um exercício para fazer hoje mesmo no atendimento.</p>
      <div className="ax-hero-foot">
        <span className="ax-btn ax-btn-primary"><Play size={17} fill="currentColor" aria-hidden="true" /> {iniciando ? "Começar" : "Continuar"}</span>
        <div className="ax-hero-meter">
          <span><i style={{ width: `${alvo.percentual}%` }} /></span>
          <small>{alvo.aulasConcluidas} de {alvo.totalAulas} aulas, {alvo.percentual}% da trilha</small>
        </div>
      </div>
    </Link>
  );
}

function RevisaoCard({ revisao }: { revisao: Awaited<ReturnType<typeof getRevisaoDoDia>> }) {
  if (revisao.totalDisponivel === 0 && !revisao.feitaHoje) return null; // ainda não há o que revisar
  return (
    <Link href="/academy/revisao" className={`academy-revisao-card ${revisao.feitaHoje ? "feita" : ""}`}>
      <span aria-hidden="true">{revisao.feitaHoje ? <CheckCircle2 size={20} /> : <Repeat2 size={20} />}</span>
      <div>
        <b>{revisao.feitaHoje ? "Revisão de hoje feita" : "Revisão do dia"}</b>
        <small>{revisao.feitaHoje ? `+${revisao.xpHoje ?? 0} XP. Amanhã tem mais três perguntas.` : "3 perguntas do que você já estudou. Leva 2 minutos."}</small>
      </div>
      {!revisao.feitaHoje && <em>Fazer agora <ArrowRight size={15} aria-hidden="true" /></em>}
    </Link>
  );
}

function Trilha({ trilha }: { trilha: TrilhaCard }) {
  const disponivel = trilha.totalAulas > 0;
  const href = trilha.proximaAulaSlug && trilha.percentual > 0 ? `/academy/aula/${trilha.proximaAulaSlug}` : `/academy/trilhas/${trilha.slug}`;
  return (
    <Link href={disponivel ? href : `/academy/trilhas/${trilha.slug}`} className="ax-track" style={{ ["--ax-track" as string]: trilha.corHex ?? "#7cff00" }}>
      <div className="ax-track-art" aria-hidden="true">
        <b>{trilha.sigla ?? trilha.nivel}</b>
        <em>{trilha.nivel}</em>
      </div>
      <div className="ax-track-body">
        <h3>{trilha.nome}</h3>
        {trilha.descricao && <p>{trilha.descricao}</p>}
        <div className="ax-track-foot">
          <span>{disponivel ? `${trilha.aulasConcluidas} de ${trilha.totalAulas} aulas` : "Em preparação"}</span>
          {disponivel && <MiniAnel percentual={trilha.percentual} />}
        </div>
      </div>
    </Link>
  );
}

function Novidade({ item }: { item: NovidadeAluno }) {
  return (
    <Link href={item.href} className="ax-row">
      <span className={`ax-tile ${item.eVideo ? "pink" : "teal"}`} aria-hidden="true">{item.eVideo ? <Play size={15} fill="currentColor" /> : <BookOpen size={15} />}</span>
      <div className="ax-row-text"><b>{item.titulo}</b><small>{item.resumo ?? item.tipoLabel.toLowerCase()}</small></div>
      <ChevronRight size={18} className="ax-chev" aria-hidden="true" />
    </Link>
  );
}
