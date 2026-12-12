import type { Metadata } from "next";

import { BotaoDemo } from "@/components/site/premium/BotaoDemo";
import { Cabeca, Faq, Fecho, HeroPagina } from "@/components/site/premium/Blocos";
import { FAQ_PLANOS } from "@/components/site/premium/dados";

export const metadata: Metadata = {
  title: "Planos | Kyron Company",
  description: "IA + CRM, Completo ou Sob medida. Proposta fechada por escrito antes de assinar, dados exportáveis e saída sem multa.",
  alternates: { canonical: "/planos" },
};

const PLANOS = [
  { n: "Plano 1", nome: "IA + CRM", para: "Para quem perde venda por demora no atendimento.", itens: ["Kyron Intelligence nos seus canais", "CRM com funil e follow-up", "Painel de atendimento", "Propostas em PDF com a sua marca"], prio: "Atendimento e WhatsApp" },
  { n: "Plano 2, o recomendado", nome: "Completo", para: "Processo comercial desenhado, sistema e equipe treinada.", itens: ["Tudo do plano IA + CRM", "Estruturação comercial e consultoria", "Módulos de gestão e indicadores", "Treinamento na Kyron Academy"], prio: "Ainda não sei, quero um diagnóstico", top: true },
  { n: "Plano 3", nome: "Sob medida", para: "Para operações com regra própria: campo, PMOC, estoque, produção.", itens: ["Módulos escolhidos para o seu negócio", "App do técnico e OS em campo", "PMOC e etiqueta QR por equipamento", "Integrações com o que você já usa"], prio: "Ordens de serviço e equipe de campo" },
];

const COMPROMISSOS = [
  ["Seus dados são seus", "Exporte tudo quando quiser, em formato aberto. Nada fica preso na Kyron."],
  ["Escopo por escrito", "Módulos, prazo e valor definidos antes de começar. Sem surpresa no meio do projeto."],
  ["Saída sem multa", "Aviso de 30 dias. Você paga só o mês em andamento."],
  ["Suporte com quem construiu", "Você fala com quem conhece o seu sistema, não com uma central de atendimento."],
];

export default function Planos() {
  return (
    <>
      <HeroPagina
        kicker="Planos"
        titulo="Escolha por onde começar."
        lede="O valor depende do tamanho da operação e dos módulos. Você recebe a proposta fechada por escrito, com escopo e prazo, antes de assinar qualquer coisa."
        origem="Abertura de Planos"
      />

      <section className="pz-sec" style={{ paddingTop: 0 }}>
        <div className="pz-wrap">
          <div className="pz-planos" data-revela="">
            {PLANOS.map((p) => (
              <article key={p.nome} className={`pz-plano${p.top ? " top" : ""}`}>
                <small>{p.n}</small>
                <b>{p.nome}</b>
                <p>{p.para}</p>
                <ul>{p.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                <BotaoDemo origem={`Planos: ${p.nome}`} prioridade={p.prio} variante={p.top ? "primary" : "glass"}>Quero este plano</BotaoDemo>
              </article>
            ))}
          </div>
          <p className="pz-note pz-center" style={{ marginTop: 18 }}>Adicionais: treinamento de equipe avulso, novos módulos e alterações.</p>
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca kicker="Sem risco escondido" titulo="Quatro compromissos em qualquer plano." />
          <div className="pz-garantias" data-revela="">
            {COMPROMISSOS.map(([b, p]) => <div key={b} className="pz-garantia"><b>{b}</b><p>{p}</p></div>)}
          </div>
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca kicker="Dúvidas" titulo="Antes de contratar." />
          <Faq itens={FAQ_PLANOS} />
        </div>
      </section>

      <Fecho titulo="Peça a proposta com escopo, prazo e valor fechados." sub="Antes dela, uma demonstração para entender a sua operação." origem="Fecho de Planos" />
    </>
  );
}
