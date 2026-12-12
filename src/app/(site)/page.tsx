import { Bot, Columns3, GraduationCap, LineChart, Wrench } from "lucide-react";
import type { Metadata } from "next";

import { BotaoDemo } from "@/components/site/premium/BotaoDemo";
import { Cabeca, Faixa, Faq, Fecho, FundoTec } from "@/components/site/premium/Blocos";
import { FAQ_HOME, GUIAS, NUMEROS } from "@/components/site/premium/dados";
import { Calculadora, Compara, Contador, Ecossistema, RaioX, Rotador, Vazamentos } from "@/components/site/premium/Interativos";
import { Vitrine } from "@/components/site/premium/Vitrine";

export const metadata: Metadata = {
  title: "Kyron Company | Sistemas sob medida, CRM e atendimento com IA",
  description:
    "CRM, atendimento com IA no WhatsApp e gestão construídos a partir do jeito que a sua empresa vende. Santa Cruz do Sul/RS, atendendo todo o Brasil.",
  alternates: { canonical: "/" },
};

const ICONES = {
  atendimento: <Bot size={24} strokeWidth={2} aria-hidden="true" />,
  crm: <Columns3 size={24} strokeWidth={2} aria-hidden="true" />,
  campo: <Wrench size={24} strokeWidth={2} aria-hidden="true" />,
  gestao: <LineChart size={24} strokeWidth={2} aria-hidden="true" />,
  academy: <GraduationCap size={24} strokeWidth={2} aria-hidden="true" />,
};

const FRASES = [
  "responde o cliente às 22h47.",
  "não esquece nenhuma proposta.",
  "mostra o mês antes de ele acabar.",
  "treina a equipe todo dia.",
] as const;

const NUM = [
  { v: 8, s: "+" }, { v: 12, s: "" }, { v: 90, s: "" }, { v: 1, s: "" },
];

export default function Home() {
  return (
    <>
      {/* Abertura: título curto, a frase que troca e o sistema rodando logo abaixo */}
      <section className="pz-hero">
        <FundoTec />
        <div className="pz-wrap pz-hero-centro">
          <p className="pz-kicker pz-entra">Kyron Company · sistemas sob medida</p>
          <h1 className="pz-h1 pz-entra" style={{ animationDelay: ".06s" }}>
            Vendas, atendimento e gestão num sistema só.
          </h1>
          <p className="pz-lede pz-entra" style={{ animationDelay: ".12s", fontSize: "clamp(18px, 1.6vw, 22px)", color: "var(--pz-text)" }}>
            Um sistema que <Rotador frases={FRASES} />
          </p>
          <p className="pz-sub pz-entra" style={{ animationDelay: ".16s" }}>
            Construído a partir do jeito que a sua empresa vende, e não o contrário.
          </p>
          <div className="pz-actions pz-entra" style={{ animationDelay: ".2s" }}>
            <BotaoDemo origem="Abertura da home" />
            <a className="pz-btn pz-btn-glass" href="/cursos/aula-aberta">Fazer a aula aberta grátis</a>
          </div>
          <ul className="pz-provas pz-entra" style={{ animationDelay: ".24s" }}>
            <li>Proposta fechada por escrito</li>
            <li>Saída sem multa</li>
            <li>Seus dados exportáveis</li>
          </ul>
          <div className="pz-entra" style={{ animationDelay: ".3s" }}>
            <Vitrine />
          </div>
        </div>
      </section>

      <Faixa />

      {/* Ecossistema: o que liga uma coisa na outra */}
      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca
            kicker="Os sistemas"
            titulo="Cinco módulos ligados a um núcleo só."
            sub="Cada módulo funciona sozinho e passa o dado pronto para o próximo. Passe o cursor ou toque num módulo para ver o que ele faz e como se liga aos outros."
          />
          <Ecossistema icones={ICONES} />
        </div>
      </section>

      {/* Dor: os vazamentos, que abrem como cartões */}
      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca
            kicker="Onde o dinheiro vaza"
            titulo="Sua empresa não perde venda por falta de cliente. Perde no caminho."
            lado={<a className="pz-link" href="/metodo">Ver o método completo</a>}
          />
          <Vazamentos />
        </div>
      </section>

      {/* Conteúdo que ensina: raio-X e guias */}
      <section className="pz-sec pz-dark">
        <FundoTec brilho={false} />
        <div className="pz-wrap" style={{ position: "relative" }}>
          <Cabeca
            kicker="Raio-X comercial"
            titulo="Em 30 segundos, veja onde a sua operação está deixando venda na mesa."
            sub="Seis hábitos das equipes que vendem com processo. Ligue o que a sua empresa já faz."
          />
          <RaioX />

          <div style={{ marginTop: 56 }}>
            <Cabeca esquerda kicker="Para usar amanhã cedo" titulo="Três guias rápidos de gestão comercial." />
            <div className="pz-painel pz-c3">
              {GUIAS.map((g, i) => (
                <article key={g.titulo} className="pz-celula pz-luz" data-revela="" style={{ ["--i" as string]: i }}>
                  <span className="pz-kicker" style={{ margin: 0 }}>GUIA {String(i + 1).padStart(2, "0")}</span>
                  <h3>{g.titulo}</h3>
                  <p>{g.intro}</p>
                  <ol className="pz-guia-lista">
                    {g.itens.map(([b, t]) => <li key={b}><span><b>{b}</b>: {t}</span></li>)}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Calculadora */}
      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca
            kicker="Faça a conta"
            titulo="Quanto custa responder tarde?"
            sub="Mexa nos números da sua operação. A conta fica só na sua tela."
          />
          <div data-revela=""><Calculadora /></div>
        </div>
      </section>

      {/* Diferença */}
      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca
            kicker="A diferença"
            titulo="Tecnologia que nasce da venda, não do código."
            sub="O processo comercial é desenhado por quem vive de vender, e só então vira sistema."
          />
          <div data-revela=""><Compara /></div>
          <div className="pz-nums" style={{ marginTop: 16 }}>
            {NUMEROS.map((n, i) => (
              <div key={n.n} className="pz-num" data-revela="" style={{ ["--i" as string]: i }}>
                <b><Contador valor={NUM[i].v} sufixo={NUM[i].s} /></b>
                <span>{n.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Aula aberta */}
      <section className="pz-sec" style={{ paddingTop: 0 }}>
        <div className="pz-wrap">
          <div className="pz-aula" data-revela="">
            <div>
              <p className="pz-kicker">Kyron Academy · aula aberta</p>
              <h2 className="pz-h2">Aprenda agora a primeira resposta que não deixa o cliente ir embora.</h2>
              <p className="pz-sub">Oito minutos, de graça e sem cadastro. Você treina com situações reais de WhatsApp e sai com um roteiro para usar hoje.</p>
              <div className="pz-actions">
                <a className="pz-btn pz-btn-primary" href="/cursos/aula-aberta">Começar a aula</a>
                <a className="pz-btn pz-btn-glass" href="/cursos">Ver os cursos</a>
              </div>
            </div>
            <div className="pz-aula-cartao">
              <small>8 MINUTOS</small>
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

      {/* Dúvidas */}
      <section className="pz-sec" style={{ paddingTop: 0 }}>
        <div className="pz-wrap">
          <div className="pz-painel pz-c12" style={{ background: "transparent", border: 0, gap: 32 }}>
            <div className="pz-s5" style={{ background: "transparent" }}>
              <Cabeca esquerda kicker="Antes de decidir" titulo="As perguntas que todo gestor faz." sub="As outras estão na página de planos, com os quatro compromissos que valem para qualquer contrato." />
              <a className="pz-link" href="/planos">Ver planos e compromissos</a>
            </div>
            <div className="pz-s7" style={{ background: "transparent" }}><Faq itens={FAQ_HOME} /></div>
          </div>
        </div>
      </section>

      <Fecho
        titulo="Cada dia sem sistema é mais um cliente respondido tarde demais."
        sub="Mostre como você vende hoje. Você sai com o diagnóstico dos seus vazamentos."
        origem="Fecho da home"
        segundo={{ href: "/sistemas", label: "Ver os sistemas" }}
      />
    </>
  );
}
