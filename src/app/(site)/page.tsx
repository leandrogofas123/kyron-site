import type { Metadata } from "next";

import { BotaoDemo } from "@/components/site/premium/BotaoDemo";
import { Cabeca, Faixa, Faq, Fecho, TituloAnimado } from "@/components/site/premium/Blocos";
import { FAQ_HOME, MODULOS, NUMEROS, ROTULO_STATUS } from "@/components/site/premium/dados";
import { Calculadora, Compara, DiaOperacao, FoneAoVivo, Vazamentos } from "@/components/site/premium/Interativos";

export const metadata: Metadata = {
  title: "Kyron Company | Sistemas sob medida, CRM e atendimento com IA",
  description:
    "CRM, atendimento com IA no WhatsApp e gestão construídos a partir do jeito que a sua empresa vende. Santa Cruz do Sul/RS, atendendo todo o Brasil.",
  alternates: { canonical: "/" },
};

const ICONE_MODULO: Record<string, React.ReactNode> = {
  atendimento: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  crm: <><path d="M3 5h18l-7 8v6l-4-2v-4z" /></>,
  campo: <><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z" /></>,
  gestao: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  academy: <><path d="m12 4 10 5-10 5L2 9z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /></>,
};
const TAMANHO = ["grande", "media", "metade", "metade", "inteira"] as const;

export default function Home() {
  return (
    <>
      {/* Abertura: a conversa que acontece sábado às 22h47, enquanto a loja está fechada */}
      <section className="pz-hero">
        <div className="pz-wrap pz-hero-grid">
          <div>
            <p className="pz-kicker">Kyron Company, sistemas sob medida</p>
            <TituloAnimado texto="Sua empresa vendendo, atendendo e se organizando num sistema só." />
            <p className="pz-lede">
              CRM, atendimento com IA e gestão construídos a partir do jeito que a sua empresa vende.
              Não é software de prateleira que obriga você a mudar o processo.
            </p>
            <div className="pz-actions">
              <BotaoDemo origem="Abertura da home" />
              <a className="pz-btn pz-btn-glass" href="/cursos/aula-aberta">Fazer a aula aberta grátis</a>
            </div>
            <ul className="pz-hero-sinais">
              <li><b>Proposta fechada</b> por escrito antes de assinar</li>
              <li><b>Saída sem multa</b> com aviso de 30 dias</li>
              <li><b>Seus dados</b> exportáveis quando quiser</li>
            </ul>
          </div>
          <FoneAoVivo />
        </div>
      </section>

      <Faixa />

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca
            kicker="Onde o dinheiro vaza"
            titulo="Sua empresa não perde venda por falta de cliente. Perde no caminho."
            sub="Quatro vazamentos que aparecem em quase toda operação que atendemos. Toque em cada cartão para ver como a Kyron resolve."
          />
          <Vazamentos />
        </div>
      </section>

      <section className="pz-sec pz-dark">
        <div className="pz-wrap">
          <Cabeca
            kicker="Faça a conta"
            titulo="Quanto custa responder tarde?"
            sub="Mexa nos números da sua operação. A conta é sua e fica só na sua tela."
          />
          <Calculadora />
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca
            esquerda
            kicker="Um dia na sua operação"
            titulo="Das 7h40 às 23h, com a Liz cuidando de cada etapa."
            sub="A Liz é a IA de atendimento da Kyron. Arraste para o lado e veja o que acontece enquanto a sua equipe vende."
          />
          <DiaOperacao />
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca
            kicker="Os sistemas"
            titulo="Cinco módulos. Comece pelo que dói mais."
            sub="Cada módulo funciona sozinho e conversa com os outros. Você amplia quando a operação pedir, sem refazer nada."
          />
          <div className="pz-bento">
            {MODULOS.map((m, i) => (
              <a key={m.id} href="/sistemas" className={`pz-mod ${TAMANHO[i]}`}>
                <span className="pz-mod-ico" style={{ background: m.cor }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONE_MODULO[m.id]}</svg>
                </span>
                <span className={`pz-status ${m.status}`}>{ROTULO_STATUS[m.status]}</span>
                <b>{m.nome}</b>
                <p>{m.frase} {m.texto}</p>
                <span className="pz-link">Ver o módulo</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca
            kicker="A diferença"
            titulo="Tecnologia que nasce da venda, não do código."
            sub="Software house aprende o seu negócio no meio do projeto. Aqui é o contrário: o processo comercial é desenhado por quem vive de vender, e só então vira sistema."
          />
          <Compara />
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <div className="pz-nums">
            {NUMEROS.map((n) => (
              <div key={n.n} className="pz-num"><b>{n.n}</b><span>{n.t}</span></div>
            ))}
          </div>
          <p className="pz-center" style={{ marginTop: 28 }}><a className="pz-link" href="/por-que-a-kyron">Conhecer a Kyron</a></p>
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <div className="pz-aula">
            <div>
              <p className="pz-kicker">Kyron Academy, aula aberta</p>
              <h2 className="pz-h2">Aprenda agora a primeira resposta que não deixa o cliente ir embora.</h2>
              <p className="pz-sub">Uma aula curta, de graça e sem cadastro. Você treina com situações reais de WhatsApp e sai com um roteiro para usar hoje.</p>
              <div className="pz-actions">
                <a className="pz-btn pz-btn-primary" href="/cursos/aula-aberta">Começar a aula</a>
                <a className="pz-btn pz-btn-glass" href="/cursos">Ver os cursos</a>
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

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca kicker="Antes de decidir" titulo="As três perguntas que todo gestor faz." />
          <Faq itens={FAQ_HOME} />
          <p className="pz-center" style={{ marginTop: 24 }}><a className="pz-link" href="/planos">Ver planos e os quatro compromissos</a></p>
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
