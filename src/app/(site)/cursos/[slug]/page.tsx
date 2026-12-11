import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FAQ } from "@/components/site/FAQ";
import { Section, SectionHeader } from "@/components/site/Section";
import { compravel, ementa, getCursoPublico, linhas } from "@/lib/academy/cursos";
import { checkoutValido, formatarPreco } from "@/lib/academy/regras-puras";
import { linkWhatsApp, SITE_URL } from "@/lib/kyron/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const curso = await getCursoPublico(slug);
  if (!curso) return { title: "Curso não encontrado" };
  return {
    title: `${curso.titulo} · Kyron Academy`,
    description: curso.subtitulo ?? curso.descricao?.slice(0, 160) ?? undefined,
    alternates: { canonical: `/cursos/${curso.slug}` },
  };
}

const Check = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0 text-kyron-blue" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

/**
 * Página de venda do curso. Ordem das seções segue o que mais converte em
 * infoproduto: promessa → para quem → o que vai conseguir → conteúdo →
 * oferta com garantia ao lado do preço → dúvidas → CTA final. O botão de
 * compra leva ao checkout externo (Kiwify/Hotmart/…); o site não cobra nada.
 */
export default async function CursoPage({ params }: Props) {
  const { slug } = await params;
  const curso = await getCursoPublico(slug);
  if (!curso) notFound();

  const podeComprar = compravel(curso);
  const checkout = podeComprar ? checkoutValido(curso.checkoutUrl) : null;
  const avisar = linkWhatsApp(`Olá! Quero ser avisado quando o curso "${curso.titulo}" abrir.`);
  const duvida = linkWhatsApp(`Olá! Tenho uma dúvida sobre o curso "${curso.titulo}".`);
  const paraQuem = linhas(curso.paraQuem);
  const aprendizados = linhas(curso.aprendizados);
  const modulosTrilha = curso.trilha?.modulos.filter((m) => m.aulas.length > 0) ?? [];
  const modulosTexto = ementa(curso.ementa);

  const cta = checkout ? (
    <a href={checkout} target="_blank" rel="noopener noreferrer"
      className="inline-flex h-12 w-full items-center justify-center rounded-full bg-kyron-blue px-6 text-[1rem] font-semibold text-kyron-on-blue transition-transform hover:-translate-y-px">
      Quero me inscrever
    </a>
  ) : avisar ? (
    <a href={avisar} target="_blank" rel="noopener noreferrer"
      className="inline-flex h-12 w-full items-center justify-center rounded-full border border-kyron-blue px-6 text-[1rem] font-semibold text-kyron-white hover:bg-kyron-blue hover:text-kyron-on-blue">
      Quero ser avisado
    </a>
  ) : null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: curso.titulo,
    description: curso.subtitulo ?? curso.descricao ?? curso.titulo,
    url: `${SITE_URL}/cursos/${curso.slug}`,
    provider: { "@type": "Organization", name: "Kyron Company", sameAs: SITE_URL },
    inLanguage: "pt-BR",
    ...(podeComprar && curso.precoCentavos
      ? { offers: { "@type": "Offer", price: (curso.precoCentavos / 100).toFixed(2), priceCurrency: "BRL", availability: "https://schema.org/InStock", url: `${SITE_URL}/cursos/${curso.slug}`, category: "Paid" } }
      : {}),
  };

  return (
    <>
      <section className="relative overflow-hidden pb-fluid-lg pt-fluid-lg">
        <div aria-hidden="true" className="pointer-events-none absolute -top-[18vw] left-1/2 aspect-square w-[min(34rem,80vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,255,0,0.1),transparent_68%)]" />
        <div className="container-kyron relative grid grid-cols-1 gap-fluid-lg lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <Link href="/cursos" className="text-fluid-2xs text-kyron-silver/70 hover:text-kyron-white">← Todos os cursos</Link>
            <p className="kyron-label mt-fluid-sm text-fluid-2xs tracking-[0.18em] text-kyron-blue">KYRON ACADEMY · {curso.categoria.toUpperCase()}</p>
            <h1 className="kyron-display mt-fluid-xs text-fluid-2xl leading-[1.05] text-kyron-white">{curso.titulo}</h1>
            {curso.subtitulo && <p className="mt-fluid-sm max-w-[60ch] text-fluid-lg text-kyron-silver">{curso.subtitulo}</p>}
            {curso.descricao && <p className="mt-fluid-sm max-w-[64ch] whitespace-pre-line text-fluid-base text-kyron-silver/90">{curso.descricao}</p>}
            <ul className="mt-fluid-md flex flex-wrap gap-x-fluid-md gap-y-fluid-2xs text-fluid-sm text-kyron-silver/80">
              {[curso.cargaHoraria, curso.formato, "Certificado com validação", "Revisão diária de 2 minutos"].filter(Boolean).map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5"><Check />{t}</li>
              ))}
            </ul>
          </div>

          <aside className="rounded-[1.25rem] border border-[var(--kyron-hairline)] bg-kyron-graphite p-fluid-md lg:sticky lg:top-24">
            {podeComprar && curso.precoCentavos ? (
              <>
                {curso.precoDeCentavos && <s className="text-fluid-sm text-kyron-silver/60">{formatarPreco(curso.precoDeCentavos)}</s>}
                <p className="kyron-display text-fluid-2xl text-kyron-white">{formatarPreco(curso.precoCentavos)}</p>
                {curso.parcelamento && <p className="text-fluid-sm text-kyron-silver">{curso.parcelamento}</p>}
              </>
            ) : (
              <>
                <p className="kyron-label text-fluid-2xs tracking-[0.18em] text-kyron-blue">EM BREVE</p>
                <p className="mt-fluid-2xs text-fluid-base text-kyron-silver">As inscrições ainda não abriram. Deixe seu contato e avisamos primeiro.</p>
              </>
            )}
            <div className="mt-fluid-sm">{cta}</div>
            <p className="mt-fluid-sm text-fluid-2xs text-kyron-silver/70">
              Garantia de {curso.garantiaDias} dias: se não for para você, peça o reembolso dentro do prazo.
              {podeComprar && " Pagamento processado pela plataforma parceira, fora do site da Kyron."}
            </p>
          </aside>
        </div>
      </section>

      {(paraQuem.length > 0 || aprendizados.length > 0) && (
        <Section>
          <div className="mx-auto grid max-w-[64rem] grid-cols-1 gap-fluid-lg md:grid-cols-2">
            {paraQuem.length > 0 && (
              <div>
                <h2 className="kyron-display text-fluid-xl text-kyron-white">Para quem é</h2>
                <ul className="mt-fluid-sm space-y-fluid-2xs">{paraQuem.map((l) => <li key={l} className="flex gap-2 text-fluid-base text-kyron-silver"><Check />{l}</li>)}</ul>
              </div>
            )}
            {aprendizados.length > 0 && (
              <div>
                <h2 className="kyron-display text-fluid-xl text-kyron-white">No fim, você vai conseguir</h2>
                <ul className="mt-fluid-sm space-y-fluid-2xs">{aprendizados.map((l) => <li key={l} className="flex gap-2 text-fluid-base text-kyron-silver"><Check />{l}</li>)}</ul>
              </div>
            )}
          </div>
        </Section>
      )}

      {(modulosTrilha.length > 0 || modulosTexto.length > 0) && (
        <Section>
          <SectionHeader eyebrow="CONTEÚDO" titulo="O que tem dentro." />
          <ol className="mx-auto max-w-[56rem] divide-y divide-[var(--kyron-hairline)] border-y border-[var(--kyron-hairline)]">
            {modulosTrilha.length > 0
              ? modulosTrilha.map((m, i) => (
                  <li key={m.nome} className="py-fluid-sm">
                    <p className="text-fluid-base font-semibold text-kyron-white"><span className="mr-2 text-kyron-blue">{String(i + 1).padStart(2, "0")}</span>{m.nome}</p>
                    <ul className="mt-fluid-2xs space-y-1 pl-8 text-fluid-sm text-kyron-silver">
                      {m.aulas.map((a) => <li key={a.titulo}>{a.titulo}{a.duracaoMin > 0 && <span className="text-kyron-silver/60"> · {a.duracaoMin} min</span>}</li>)}
                    </ul>
                  </li>
                ))
              : modulosTexto.map((m, i) => (
                  <li key={m.titulo} className="py-fluid-sm">
                    <p className="text-fluid-base font-semibold text-kyron-white"><span className="mr-2 text-kyron-blue">{String(i + 1).padStart(2, "0")}</span>{m.titulo}</p>
                    {m.detalhe && <p className="mt-1 pl-8 text-fluid-sm text-kyron-silver">{m.detalhe}</p>}
                  </li>
                ))}
          </ol>
        </Section>
      )}

      <FAQ perguntas={[
        { p: "Como recebo o acesso?", r: "Depois da compra, crie sua conta na Kyron Academy com o mesmo e-mail usado no pagamento. A equipe Kyron confere a compra e libera o curso na sua conta." },
        { p: "Por quanto tempo tenho acesso?", r: "O curso fica na sua conta da Kyron Academy pelo período informado na oferta, para estudar no seu ritmo e revisar quando precisar." },
        { p: "E se eu não gostar?", r: `Você tem ${curso.garantiaDias} dias de garantia. Dentro do prazo, peça o reembolso na plataforma onde fez o pagamento.` },
        { p: "Tem certificado?", r: "Sim. Concluindo todas as aulas e avaliações, o certificado é emitido com um código que qualquer pessoa pode validar." },
        { p: "Dá para comprar para a minha equipe?", r: "Sim. Para empresas, liberamos o curso para todo o time e o gestor acompanha o progresso de cada vendedor. Fale com a Kyron pelo WhatsApp." },
      ]} />

      <Section>
        <div className="mx-auto flex max-w-[40rem] flex-col items-center text-center">
          <h2 className="kyron-display text-fluid-xl text-kyron-white">{podeComprar ? "Pronto para começar?" : "Quer ser avisado quando abrir?"}</h2>
          <div className="mt-fluid-md w-full max-w-[22rem]">{cta}</div>
          {duvida && <a href={duvida} target="_blank" rel="noopener noreferrer" className="mt-fluid-sm text-fluid-sm text-kyron-silver hover:text-kyron-white">Tirar uma dúvida no WhatsApp</a>}
        </div>
      </Section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </>
  );
}
