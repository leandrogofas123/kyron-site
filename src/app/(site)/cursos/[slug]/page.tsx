import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FAQ } from "@/components/site/FAQ";
import { compravel, ementa, getCursoPublico, linhas } from "@/lib/academy/cursos";
import { checkoutValido, formatarPreco } from "@/lib/academy/regras-puras";
import { linkWhatsApp, SITE_URL } from "@/lib/kyron/site";
import "../vitrine.css";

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
    <a href={checkout} target="_blank" rel="noopener noreferrer" className="kv-btn kv-btn-primary kv-btn-block">Quero me inscrever</a>
  ) : avisar ? (
    <a href={avisar} target="_blank" rel="noopener noreferrer" className="kv-btn kv-btn-glass kv-btn-block">Quero ser avisado</a>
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
    <div className="kv">
      <section className="kv-hero kv-course-hero">
        <div className="kv-wrap kv-course-grid">
          <div>
            <Link href="/cursos" className="kv-back">Todos os cursos</Link>
            <p className="kv-kicker" style={{ marginTop: 22 }}>{curso.categoria}</p>
            <h1 className="kv-h1 kv-h1-course">{curso.titulo}</h1>
            {curso.subtitulo && <p className="kv-lede">{curso.subtitulo}</p>}
            {curso.descricao && <p className="kv-desc">{curso.descricao}</p>}
            <ul className="kv-facts">
              {[curso.cargaHoraria, curso.formato, "Certificado com validação", "Revisão do dia de 2 minutos"].filter(Boolean).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <aside className="kv-offer">
            {podeComprar && curso.precoCentavos ? (
              <>
                {curso.precoDeCentavos && <s className="kv-offer-de">{formatarPreco(curso.precoDeCentavos)}</s>}
                <p className="kv-offer-price">{formatarPreco(curso.precoCentavos)}</p>
                {curso.parcelamento && <p className="kv-offer-note">{curso.parcelamento}</p>}
              </>
            ) : (
              <>
                <p className="kv-offer-title">Inscrições em breve</p>
                <p className="kv-offer-note">As inscrições ainda não abriram. Deixe seu contato e avisamos você primeiro.</p>
              </>
            )}
            <div style={{ marginTop: 20 }}>{cta}</div>
            <p className="kv-offer-small">
              Garantia de {curso.garantiaDias} dias: se não for para você, peça o reembolso dentro do prazo.
              {podeComprar && " O pagamento é feito na plataforma parceira, fora do site da Kyron."}
            </p>
          </aside>
        </div>
      </section>

      {(paraQuem.length > 0 || aprendizados.length > 0) && (
        <section className="kv-section">
          <div className="kv-wrap kv-two">
            {paraQuem.length > 0 && (
              <div className="kv-panel">
                <h2 className="kv-h3">Para quem é</h2>
                <ul className="kv-checks">{paraQuem.map((l) => <li key={l}>{l}</li>)}</ul>
              </div>
            )}
            {aprendizados.length > 0 && (
              <div className="kv-panel">
                <h2 className="kv-h3">No fim, você vai conseguir</h2>
                <ul className="kv-checks">{aprendizados.map((l) => <li key={l}>{l}</li>)}</ul>
              </div>
            )}
          </div>
        </section>
      )}

      {(modulosTrilha.length > 0 || modulosTexto.length > 0) && (
        <section className="kv-section">
          <div className="kv-wrap">
            <header className="kv-head"><h2 className="kv-h2">O que tem dentro.</h2></header>
            <ol className="kv-syllabus">
              {modulosTrilha.length > 0
                ? modulosTrilha.map((m, i) => (
                    <li key={m.nome}>
                      <details open={i === 0}>
                        <summary><span className="kv-ladder-n">{i + 1}</span><b>{m.nome}</b><small>{m.aulas.length} aulas</small></summary>
                        <ul>{m.aulas.map((a) => <li key={a.titulo}><span>{a.titulo}</span>{a.duracaoMin > 0 && <small>{a.duracaoMin} min</small>}</li>)}</ul>
                      </details>
                    </li>
                  ))
                : modulosTexto.map((m, i) => (
                    <li key={m.titulo}>
                      <div className="kv-syllabus-row"><span className="kv-ladder-n">{i + 1}</span><b>{m.titulo}</b></div>
                      {m.detalhe && <p>{m.detalhe}</p>}
                    </li>
                  ))}
            </ol>
          </div>
        </section>
      )}

      <FAQ perguntas={[
        { p: "Como recebo o acesso?", r: "Depois da compra, crie sua conta na Kyron Academy com o mesmo e-mail usado no pagamento. A equipe Kyron confere a compra e libera o curso na sua conta." },
        { p: "Por quanto tempo tenho acesso?", r: "O curso fica na sua conta da Kyron Academy pelo período informado na oferta, para estudar no seu ritmo e revisar quando precisar." },
        { p: "E se eu não gostar?", r: `Você tem ${curso.garantiaDias} dias de garantia. Dentro do prazo, peça o reembolso na plataforma onde fez o pagamento.` },
        { p: "Tem certificado?", r: "Sim. Concluindo todas as aulas e avaliações, o certificado é emitido com um código que qualquer pessoa pode validar." },
        { p: "Dá para comprar para a minha equipe?", r: "Sim. Para empresas, liberamos o curso para todo o time e o gestor acompanha o progresso de cada vendedor. Fale com a Kyron pelo WhatsApp." },
      ]} />

      <section className="kv-final">
        <div className="kv-wrap kv-center">
          <h2 className="kv-h2">{podeComprar ? "Pronto para começar?" : "Quer ser avisado quando abrir?"}</h2>
          <div style={{ marginTop: 28, width: "min(22rem, 100%)" }}>{cta}</div>
          {duvida && <a href={duvida} target="_blank" rel="noopener noreferrer" className="kv-link">Tirar uma dúvida no WhatsApp</a>}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </div>
  );
}
