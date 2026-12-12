import type { Metadata } from "next";

import { FAQ } from "@/components/site/FAQ";
import { getCursosVitrine } from "@/lib/academy/cursos";
import { linkWhatsApp } from "@/lib/kyron/site";
import { CursoCard } from "./CursoCard";
import { IphoneAcademy } from "./IphoneAcademy";
import "./vitrine.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kyron Academy: treinamento de vendas, atendimento e IA",
  description:
    "Aulas de 5 minutos, revisão do dia de 2 minutos e certificado. Treinamentos de vendas, atendimento pelo WhatsApp, gestão comercial e inteligência artificial para empresas.",
  alternates: { canonical: "/cursos" },
};

/** Temas das primeiras turmas: aparecem enquanto nenhum curso está publicado. */
const TEMAS = [
  {
    nome: "Vendas e atendimento",
    cor: "var(--kv-green)",
    itens: ["Abordagem no balcão e objeções", "Atendimento e vendas pelo WhatsApp", "Pós-venda que traz o cliente de volta"],
  },
  {
    nome: "Inteligência artificial",
    cor: "var(--kv-indigo)",
    itens: ["IA na rotina da empresa, do prompt à automação", "IA aplicada ao comercial", "IA na advocacia com segurança"],
  },
  {
    nome: "Gestão comercial",
    cor: "var(--kv-orange)",
    itens: ["Rotina e indicadores do time", "Metas e previsão de vendas", "Reunião semanal e conversas individuais"],
  },
] as const;

const NIVEIS = [
  ["N1", "Vendedor Júnior", "Atendimento, produto e postura."],
  ["N2", "Vendedor Intermediário", "Negociação, objeções e ticket maior."],
  ["N3", "Vendedor Hunter", "Prospecção ativa e carteira."],
  ["N4", "Líder de Time", "Rotina, indicadores e feedback."],
  ["N5", "Gerente Comercial", "Estratégia, metas e unidade."],
  ["N6", "Direção", "Visão de negócio e cultura."],
] as const;

const PERGUNTAS = [
  { p: "Como recebo o acesso depois de comprar?", r: "Crie sua conta na Kyron Academy com o mesmo e-mail da compra. A equipe Kyron confere o pagamento e libera o curso na sua conta." },
  { p: "Quanto tempo por dia preciso?", r: "Cada aula leva cerca de 5 minutos e a revisão do dia, 2 minutos. Dá para estudar entre um atendimento e outro, pelo celular ou pelo computador." },
  { p: "E se eu não gostar?", r: "Todo curso tem garantia de no mínimo 7 dias, conforme o Código de Defesa do Consumidor. Dentro do prazo, você pede o reembolso direto na plataforma de pagamento." },
  { p: "Tem certificado?", r: "Sim. Ao concluir todas as aulas e avaliações da trilha, o certificado é emitido com um código que qualquer pessoa pode validar." },
  { p: "Posso treinar a minha equipe inteira?", r: "Sim. Para empresas, a Kyron libera os cursos para todo o time e o gestor acompanha o progresso de cada pessoa num relatório. Fale com a gente pelo WhatsApp." },
];

export default async function CursosPage() {
  const cursos = await getCursosVitrine();
  const categorias = [...new Set(cursos.map((c) => c.categoria))];
  const avisar = linkWhatsApp("Olá! Quero entrar na lista de espera dos cursos da Kyron Academy.");
  const empresa = linkWhatsApp("Olá! Quero treinar a minha equipe com a Kyron Academy.");

  return (
    <div className="kv">
      {/* ── Abertura ─────────────────────────────────────────── */}
      <section className="kv-hero">
        <div className="kv-wrap kv-hero-grid">
          <div className="kv-hero-copy">
            <p className="kv-kicker">Kyron Academy</p>
            <h1 className="kv-h1">Cinco minutos por dia. Um time que vende diferente.</h1>
            <p className="kv-lede">
              Aulas curtas de vendas, atendimento e inteligência artificial, uma revisão de dois minutos por dia
              e um painel para o gestor ver quem está evoluindo. Tudo no celular, entre um cliente e outro.
            </p>
            <div className="kv-actions">
              <a href="/cursos/aula-aberta" className="kv-btn kv-btn-primary">Fazer a aula aberta grátis</a>
              <a href="#cursos" className="kv-btn kv-btn-glass">Ver os cursos</a>
              {empresa && (
                <a href={empresa} target="_blank" rel="noopener noreferrer" className="kv-btn kv-btn-glass">Treinar minha equipe</a>
              )}
            </div>
            <ul className="kv-facts">
              <li><b>5 min</b> por aula</li>
              <li><b>2 min</b> de revisão por dia</li>
              <li><b>Certificado</b> com validação</li>
            </ul>
          </div>
          <IphoneAcademy />
        </div>
      </section>

      {/* ── Aula aberta: uma aula de verdade para quem visita ── */}
      <section className="kv-section">
        <div className="kv-wrap">
          <div className="pz-aula">
            <div>
              <p className="pz-kicker">Aula aberta, grátis e sem cadastro</p>
              <h2 className="pz-h2">Aprenda agora a primeira resposta que não deixa o cliente ir embora.</h2>
              <p className="pz-sub">Oito minutos: o método em três partes, treino com quatro clientes de WhatsApp e os roteiros prontos para copiar.</p>
              <div className="pz-actions">
                <a className="pz-btn pz-btn-primary" href="/cursos/aula-aberta">Começar a aula</a>
              </div>
            </div>
            <div className="pz-aula-cartao">
              <small>8 minutos</small>
              <b>A primeira resposta no WhatsApp</b>
              <ol>
                <li>Por que os primeiros minutos decidem a venda</li>
                <li>A resposta em três partes</li>
                <li>Treino com quatro clientes</li>
                <li>Seu roteiro pronto para copiar</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── Como funciona ───────────────────────────────────── */}
      <section className="kv-section">
        <div className="kv-wrap">
          <header className="kv-head">
            <h2 className="kv-h2">Feito para quem não tem tempo de parar para estudar.</h2>
            <p className="kv-sub">A Academy foi desenhada para a rotina de loja, escritório e equipe comercial: o treino acontece em pequenas doses e volta no dia seguinte para não ser esquecido.</p>
          </header>

          <div className="kv-bento">
            <article className="kv-panel kv-panel-lesson">
              <h3>Aula de 5 minutos</h3>
              <p>Leitura curta, um exemplo real e um exercício para fazer no próximo atendimento.</p>
              <div className="kv-mock kv-mock-lesson" aria-hidden="true">
                <span className="kv-mock-line w90" /><span className="kv-mock-line w75" /><span className="kv-mock-line w82" />
                <div className="kv-mock-callout"><b>Na prática</b><span>Nos próximos 3 atendimentos, troque o “Posso ajudar?” por um comentário sobre o produto.</span></div>
              </div>
            </article>

            <article className="kv-panel kv-panel-review">
              <h3>Revisão do dia</h3>
              <p>Três perguntas do que você já estudou. Relembrar em dias diferentes é o que faz o conteúdo ficar.</p>
              <div className="kv-mock kv-mock-quiz" aria-hidden="true">
                <small>Pergunta 2 de 3</small>
                <b>Quando o cliente diz “vou pensar”, o melhor caminho é:</b>
                <span className="kv-opt">Dar um desconto na hora</span>
                <span className="kv-opt on">Perguntar o que falta para decidir</span>
                <span className="kv-opt">Encerrar e esperar ele voltar</span>
              </div>
            </article>

            <article className="kv-panel kv-panel-streak">
              <h3>Sequência e anéis</h3>
              <p>Cada dia de estudo fecha um anel. O time vê o próprio progresso e quer manter a sequência.</p>
              <div className="kv-week" aria-hidden="true">
                {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => (
                  <span key={i} className={i < 5 ? "on" : i === 5 ? "hoje" : ""}>{d}</span>
                ))}
              </div>
            </article>

            <article className="kv-panel kv-panel-manager">
              <h3>Painel do gestor</h3>
              <p>Quem estudou, quem parou e em que trilha cada pessoa está, com exportação para planilha.</p>
              <div className="kv-mock kv-mock-table" aria-hidden="true">
                {[["Ana", 82, "Em dia"], ["Bruno", 46, "Em dia"], ["Carla", 12, "Parou há 6 dias"]].map(([n, p, s]) => (
                  <div key={n as string} className="kv-tr">
                    <span>{n}</span>
                    <span className="kv-meter"><i style={{ width: `${p}%` }} /></span>
                    <small className={(s as string).startsWith("Parou") ? "alert" : ""}>{s}</small>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Cursos ──────────────────────────────────────────── */}
      <section id="cursos" className="kv-section kv-courses">
        <div className="kv-wrap">
          {cursos.length === 0 ? (
            <>
              <header className="kv-head">
                <h2 className="kv-h2">As primeiras turmas estão abrindo.</h2>
                <p className="kv-sub">Os treinamentos estão sendo finalizados em três áreas. Entre na lista de espera e avisamos você assim que as matrículas abrirem.</p>
              </header>
              <div className="kv-themes">
                {TEMAS.map((t) => (
                  <article key={t.nome} className="kv-theme" style={{ ["--kv-theme" as string]: t.cor }}>
                    <span className="kv-theme-dot" aria-hidden="true" />
                    <h3>{t.nome}</h3>
                    <ul>{t.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                  </article>
                ))}
              </div>
              {avisar && (
                <div className="kv-center">
                  <a href={avisar} target="_blank" rel="noopener noreferrer" className="kv-btn kv-btn-primary">Entrar na lista de espera</a>
                </div>
              )}
            </>
          ) : (
            <>
              <header className="kv-head">
                <h2 className="kv-h2">Escolha por onde começar.</h2>
                <p className="kv-sub">Cada curso mostra para quem é, o que você vai conseguir fazer no fim e quanto tempo leva.</p>
                {categorias.length > 1 && (
                  <nav aria-label="Categorias" className="kv-chips">
                    {categorias.map((c) => <a key={c} href={`#${encodeURIComponent(c)}`}>{c}</a>)}
                  </nav>
                )}
              </header>
              {categorias.map((categoria) => (
                <div key={categoria} id={encodeURIComponent(categoria)} className="kv-cat">
                  <h3 className="kv-h3">{categoria}</h3>
                  <div className="kv-grid">
                    {cursos.filter((c) => c.categoria === categoria).map((c) => <CursoCard key={c.id} curso={c} />)}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </section>

      {/* ── Carreira ────────────────────────────────────────── */}
      <section className="kv-section">
        <div className="kv-wrap">
          <header className="kv-head">
            <h2 className="kv-h2">Uma trilha para cada degrau da carreira comercial.</h2>
            <p className="kv-sub">Do primeiro emprego no balcão à direção da empresa, cada nível tem o seu conteúdo e libera o próximo.</p>
          </header>
          <ol className="kv-ladder">
            {NIVEIS.map(([n, nome, desc]) => (
              <li key={n}>
                <span className="kv-ladder-n">{n}</span>
                <b>{nome}</b>
                <span>{desc}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Empresas ────────────────────────────────────────── */}
      <section className="kv-section">
        <div className="kv-wrap">
          <div className="kv-company">
            <div>
              <h2 className="kv-h2">Treine o time inteiro e acompanhe cada pessoa.</h2>
              <p className="kv-sub">A Kyron libera os cursos para toda a equipe, monta as trilhas por cargo e entrega ao gestor um relatório com quem está em dia, quem parou e onde cada um tem mais dificuldade.</p>
              <ul className="kv-checks">
                <li>Trilhas por cargo, do vendedor ao gerente</li>
                <li>Relatório por pessoa com exportação em planilha</li>
                <li>Conteúdo com a linguagem e os produtos da sua empresa</li>
              </ul>
            </div>
            {empresa && (
              <a href={empresa} target="_blank" rel="noopener noreferrer" className="kv-btn kv-btn-primary">Falar com a Kyron</a>
            )}
          </div>
        </div>
      </section>

      {/* ── Por que funciona ────────────────────────────────── */}
      <section className="kv-section">
        <div className="kv-wrap">
          <header className="kv-head">
            <h2 className="kv-h2">Por que pouco todo dia funciona melhor.</h2>
          </header>
          <div className="kv-why">
            <article>
              <h3>Doses curtas</h3>
              <p>Uma aula que cabe entre dois atendimentos é concluída. Um curso de três horas fica para depois.</p>
            </article>
            <article>
              <h3>Revisão em dias diferentes</h3>
              <p>Relembrar um conteúdo alguns dias depois fixa mais do que estudar tudo de uma vez. É um dos efeitos mais estudados da pesquisa sobre aprendizagem.</p>
            </article>
            <article>
              <h3>Prática no mesmo dia</h3>
              <p>Toda aula termina com um exercício para o próximo atendimento. O que é usado no mesmo dia vira hábito.</p>
            </article>
          </div>
        </div>
      </section>

      <FAQ perguntas={PERGUNTAS} />

      {/* ── Fecho ───────────────────────────────────────────── */}
      <section className="kv-final">
        <div className="kv-wrap kv-center">
          <h2 className="kv-h2">Comece pelo próximo atendimento.</h2>
          <div className="kv-actions kv-actions-center">
            <a href="#cursos" className="kv-btn kv-btn-primary">Ver os cursos</a>
            {empresa && <a href={empresa} target="_blank" rel="noopener noreferrer" className="kv-btn kv-btn-glass">Treinar minha equipe</a>}
          </div>
        </div>
      </section>
    </div>
  );
}
