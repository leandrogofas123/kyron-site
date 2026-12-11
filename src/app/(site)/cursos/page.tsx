import type { Metadata } from "next";

import { FAQ } from "@/components/site/FAQ";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeader } from "@/components/site/Section";
import { getCursosVitrine } from "@/lib/academy/cursos";
import { linkWhatsApp } from "@/lib/kyron/site";
import { CursoCard } from "./CursoCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kyron Academy — cursos de vendas e inteligência artificial",
  description:
    "Treinamentos práticos de vendas, atendimento e inteligência artificial aplicada ao comercial. Aulas curtas, revisão diária e certificado na Kyron Academy.",
  alternates: { canonical: "/cursos" },
};

const PASSOS = [
  ["Escolha o curso", "Veja a ementa, para quem é e o que você vai conseguir fazer no fim."],
  ["Pague no checkout da plataforma parceira", "O pagamento acontece fora do site, na plataforma de pagamento do curso, com as formas que ela oferece."],
  ["Estude na Kyron Academy", "Aulas curtas, revisão do dia de 2 minutos, sequência de estudo e certificado no fim da trilha."],
] as const;

const PERGUNTAS = [
  { p: "Como recebo o acesso depois de comprar?", r: "Crie sua conta na Kyron Academy com o mesmo e-mail da compra. A equipe Kyron confere o pagamento e libera o curso na sua conta." },
  { p: "E se eu não gostar?", r: "Todo curso tem garantia de no mínimo 7 dias, conforme o Código de Defesa do Consumidor. Dentro do prazo, você pede o reembolso direto na plataforma de pagamento." },
  { p: "Tem certificado?", r: "Sim. Ao concluir todas as aulas e avaliações da trilha, o certificado é emitido com código de validação público." },
  { p: "Posso treinar a minha equipe inteira?", r: "Sim. Para empresas, a Kyron libera o curso para todos os vendedores e o gestor acompanha o progresso de cada um em um relatório. Fale com a gente pelo WhatsApp." },
];

export default async function CursosPage() {
  const cursos = await getCursosVitrine();
  const categorias = [...new Set(cursos.map((c) => c.categoria))];
  const avisar = linkWhatsApp("Olá! Quero ser avisado quando os cursos da Kyron Academy abrirem.");
  const empresa = linkWhatsApp("Olá! Quero treinar a minha equipe com a Kyron Academy.");

  return (
    <>
      <PageHero
        eyebrow="KYRON ACADEMY"
        titulo={<>Treinamento que vira <span className="text-kyron-blue">venda</span>.</>}
        lede="Cursos práticos de vendas, atendimento e inteligência artificial aplicada ao comercial. Aulas curtas para encaixar na rotina, revisão diária para fixar e certificado no fim."
      >
        {categorias.length > 1 && (
          <nav aria-label="Categorias" className="mt-fluid-md flex flex-wrap justify-center gap-2">
            {categorias.map((c) => (
              <a key={c} href={`#${encodeURIComponent(c)}`} className="rounded-full border border-[var(--kyron-hairline-strong)] px-3.5 py-1.5 text-[0.88rem] text-kyron-silver hover:text-kyron-white">{c}</a>
            ))}
          </nav>
        )}
      </PageHero>

      <Section semBorda>
        {cursos.length === 0 ? (
          <div className="mx-auto max-w-[52ch] rounded-[1.25rem] border border-[var(--kyron-hairline)] bg-kyron-graphite p-fluid-lg text-center">
            <p className="kyron-label text-fluid-2xs tracking-[0.18em] text-kyron-blue">EM BREVE</p>
            <h2 className="kyron-display mt-fluid-xs text-fluid-xl text-kyron-white">As primeiras turmas estão sendo preparadas.</h2>
            <p className="mt-fluid-sm text-fluid-base text-kyron-silver">Treinamento de vendas e inteligência artificial para o comercial. Deixe seu contato e avisamos quando abrir.</p>
            {avisar && (
              <a href={avisar} target="_blank" rel="noopener noreferrer"
                className="mt-fluid-md inline-flex h-11 items-center rounded-full bg-kyron-blue px-6 text-[0.95rem] font-semibold text-kyron-on-blue">
                Quero ser avisado
              </a>
            )}
          </div>
        ) : (
          categorias.map((categoria) => (
            <div key={categoria} id={encodeURIComponent(categoria)} className="mb-fluid-xl scroll-mt-24 last:mb-0">
              <h2 className="kyron-display mb-fluid-sm text-fluid-xl text-kyron-white">{categoria}</h2>
              <div className="grid grid-cols-1 gap-fluid-sm sm:grid-cols-2 lg:grid-cols-3">
                {cursos.filter((c) => c.categoria === categoria).map((c) => <CursoCard key={c.id} curso={c} />)}
              </div>
            </div>
          ))
        )}
      </Section>

      <Section>
        <SectionHeader eyebrow="COMO FUNCIONA" titulo="Do checkout à primeira aula." />
        <ol className="mx-auto grid max-w-[64rem] grid-cols-1 gap-fluid-sm md:grid-cols-3">
          {PASSOS.map(([titulo, texto], i) => (
            <li key={titulo} className="rounded-[1.25rem] border border-[var(--kyron-hairline)] bg-kyron-graphite p-fluid-md">
              <span className="kyron-display text-fluid-xl text-kyron-blue">{i + 1}</span>
              <h3 className="mt-fluid-2xs text-fluid-base font-semibold text-kyron-white">{titulo}</h3>
              <p className="mt-fluid-2xs text-fluid-sm text-kyron-silver">{texto}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="mx-auto flex max-w-[64rem] flex-col items-start gap-fluid-sm rounded-[1.25rem] border border-[var(--kyron-hairline)] bg-kyron-graphite p-fluid-lg md:flex-row md:items-center md:justify-between">
          <div>
            <p className="kyron-label text-fluid-2xs tracking-[0.18em] text-kyron-blue">PARA EMPRESAS</p>
            <h2 className="kyron-display mt-fluid-2xs text-fluid-xl text-kyron-white">Treine o time inteiro e acompanhe cada vendedor.</h2>
            <p className="mt-fluid-2xs max-w-[56ch] text-fluid-sm text-kyron-silver">Acesso para toda a equipe, trilhas por cargo e relatório do gestor com quem está em dia e quem parou.</p>
          </div>
          {empresa && (
            <a href={empresa} target="_blank" rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center rounded-full border border-kyron-blue px-6 text-[0.95rem] font-semibold text-kyron-white hover:bg-kyron-blue hover:text-kyron-on-blue">
              Falar com a Kyron
            </a>
          )}
        </div>
      </Section>

      <FAQ perguntas={PERGUNTAS} />
    </>
  );
}
