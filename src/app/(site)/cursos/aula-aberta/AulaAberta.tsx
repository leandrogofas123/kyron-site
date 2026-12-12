"use client";

import { useEffect, useRef, useState } from "react";

import { abrirDemo } from "@/components/site/premium/demo-evento";

/**
 * Aula aberta da Kyron Academy: "A primeira resposta no WhatsApp".
 * Quatro passos, sem cadastro e sem gravar nada: explicação curta, o método
 * em três partes, treino com quatro clientes (feedback na hora) e o roteiro
 * pronto para copiar. As empresas e os valores do treino são fictícios.
 */

type Cena = {
  contexto: string;
  cliente: string;
  opcoes: { txt: string; porque: string }[];
  certa: number;
};

const CENAS: Cena[] = [
  {
    contexto: "Climatiza, empresa fictícia de ar-condicionado. Terça, 22:40",
    cliente: "Boa noite, quanto custa a instalação de um split de 12 mil?",
    opcoes: [
      { txt: "Boa noite! Depende, preciso ver o local.", porque: "Não acolheu, não respondeu e não deu o próximo passo. O cliente vai perguntar para a próxima empresa da lista." },
      { txt: "Boa noite, Marcos! Obrigado por chamar. A instalação do split de 12.000 BTU fica entre R$ 450 e R$ 600, conforme a distância da tubulação. Para eu fechar o valor: é parede de alvenaria ou drywall?", porque: "Acolheu pelo nome, respondeu o que ele perguntou com uma faixa honesta e avançou com uma pergunta fácil de responder." },
      { txt: "Olá! Segue o nosso catálogo completo em PDF.", porque: "Empurra o trabalho para o cliente. Ele perguntou uma coisa só, e agora precisa procurar a resposta num arquivo." },
    ],
    certa: 1,
  },
  {
    contexto: "Passo Firme, loja fictícia de calçados. Sábado, 10:15",
    cliente: "Vocês têm aquele tênis branco da vitrine no 42?",
    opcoes: [
      { txt: "Temos sim!", porque: "Respondeu, mas parou aí. Sem próximo passo, a conversa morre e o cliente fica de \"passar aí qualquer dia\"." },
      { txt: "Qual o modelo exato? Manda uma foto.", porque: "Pediu esforço antes de ajudar, e sem acolher. Quando dá para descobrir sozinho, descubra." },
      { txt: "Oi, Júlia! Temos o 42 sim, no branco e no preto. Quer que eu separe um par para você provar hoje à tarde ou amanhã de manhã?", porque: "Acolheu, respondeu com o que ela precisava saber e ofereceu duas opções de horário. Escolher entre duas é mais fácil que decidir do zero." },
    ],
    certa: 2,
  },
  {
    contexto: "Climatiza. Quinta, 15:02, depois da proposta enviada",
    cliente: "Achei caro. No concorrente está mais barato.",
    opcoes: [
      { txt: "Entendo, Paulo, comparar é o certo. Me conta o que vem incluso na outra proposta? Assim te mostro lado a lado o que muda e você decide com tudo na mesa.", porque: "Validou sem se defender, fez uma pergunta que traz informação e colocou a decisão nas mãos dele, com critério." },
      { txt: "Infelizmente não conseguimos baixar o valor.", porque: "Fechou a porta sem entender a objeção. Às vezes o outro orçamento nem inclui a mesma coisa." },
      { txt: "Consigo te dar 10% de desconto agora.", porque: "Deu desconto antes de entender. Ensina o cliente a sempre pedir e corta a sua margem sem necessidade." },
    ],
    certa: 0,
  },
  {
    contexto: "Climatiza. Domingo, 19:48",
    cliente: "Oi",
    opcoes: [
      { txt: "Oi", porque: "Espelhar o \"oi\" não leva a lugar nenhum. O cliente precisa sentir que chegou no lugar certo." },
      { txt: "Oi! Aqui é a Carla, da Climatiza. Que bom que você chamou. Me conta: é para casa ou para empresa?", porque: "Se apresentou, acolheu e já avançou com uma pergunta de duas opções. Em uma mensagem, a conversa começou a andar." },
      { txt: "Olá, em que posso ajudar?", porque: "Educado, mas genérico. Funciona, só que deixa todo o trabalho de explicar com o cliente." },
    ],
    certa: 1,
  },
];

const ROTEIROS = [
  { titulo: "Primeiro contato", txt: "Oi, [nome]! Aqui é [seu nome], da [empresa]. Que bom que você chamou.\nMe conta: [opção A] ou [opção B]?" },
  { titulo: "Pergunta de preço", txt: "Oi, [nome]! Obrigado por perguntar. [Produto] fica [faixa de preço], conforme [o que muda o valor].\nPara eu te passar o valor fechado: [pergunta simples]?" },
  { titulo: "Fora do horário", txt: "Oi, [nome]! Recebi a sua mensagem. Amanhã às [hora] eu te respondo com tudo certinho.\nSe já puder adiantar: [pergunta simples]?" },
  { titulo: "Achei caro", txt: "Entendo, [nome], comparar é o certo. Me conta o que vem incluso na outra proposta?\nAssim te mostro lado a lado o que muda e você decide com tudo na mesa." },
];

const TOTAL = 4;

export function AulaAberta() {
  const [passo, setPasso] = useState(0);
  const [respostas, setRespostas] = useState<(number | null)[]>(CENAS.map(() => null));
  const [cena, setCena] = useState(0);
  const [copiado, setCopiado] = useState<string | null>(null);
  const topo = useRef<HTMLDivElement>(null);
  const montou = useRef(false);

  useEffect(() => {
    if (!montou.current) { montou.current = true; return; }
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    topo.current?.scrollIntoView({ block: "start", behavior: suave ? "smooth" : "auto" });
  }, [passo, cena]);

  const acertos = respostas.filter((r, i) => r === CENAS[i].certa).length;
  const progresso = passo === 2 ? (2 + (cena + (respostas[cena] !== null ? 1 : 0)) / CENAS.length) / TOTAL : passo / TOTAL;

  function copiar(t: { titulo: string; txt: string }) {
    navigator.clipboard?.writeText(t.txt).then(() => {
      setCopiado(t.titulo);
      window.setTimeout(() => setCopiado(null), 1800);
    }).catch(() => setCopiado(null));
  }

  const atual = CENAS[cena];
  const escolhida = respostas[cena];

  return (
    <div className="pz-licao" ref={topo} style={{ scrollMarginTop: 96 }}>
      <div className="pz-licao-topo">
        <div className="pz-licao-barra" role="progressbar" aria-label="Progresso da aula" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.min(progresso, 1) * 100)}>
          <i style={{ width: `${Math.min(progresso, 1) * 100}%` }} />
        </div>
        <span>{passo < TOTAL ? `Parte ${passo + 1} de ${TOTAL}` : "Aula concluída"}</span>
      </div>

      {passo === 0 && (
        <div className="pz-licao-passo" key="p0">
          <h2>Os primeiros minutos decidem a venda.</h2>
          <p>Quem procura um produto ou serviço pelo WhatsApp costuma chamar mais de uma empresa ao mesmo tempo. A conversa que anda primeiro, e anda bem, sai na frente. Não é a mais barata. É a que facilita a decisão.</p>
          <div className="pz-licao-bloco">
            <b>O erro mais comum não é demorar. É responder sem levar a conversa para frente.</b>
            <p>&quot;Temos sim&quot;, &quot;depende&quot; e &quot;segue o catálogo&quot; são respostas. Mas deixam o cliente parado, e cliente parado vai olhar o concorrente.</p>
          </div>
          <div className="pz-licao-bloco">
            <b>Nesta aula você vai sair com:</b>
            <p>Um método de três partes para qualquer primeira resposta, treino com quatro clientes e quatro roteiros prontos para copiar.</p>
          </div>
        </div>
      )}

      {passo === 1 && (
        <div className="pz-licao-passo" key="p1">
          <h2>A resposta em três partes.</h2>
          <p>Toda primeira resposta boa faz três coisas, nesta ordem. Grave como <b>acolha, responda, avance</b>.</p>
          <div className="pz-tres-partes">
            <div className="pz-parte"><i>1</i><b>Acolha</b><p>Use o nome, diga quem é e mostre que a mensagem chegou no lugar certo.</p></div>
            <div className="pz-parte"><i>2</i><b>Responda</b><p>Responda exatamente o que foi perguntado. Se o preço varia, dê uma faixa honesta e diga do que depende.</p></div>
            <div className="pz-parte"><i>3</i><b>Avance</b><p>Termine com uma pergunta fácil, de preferência com duas opções. Ela puxa a próxima mensagem.</p></div>
          </div>
          <div className="pz-exemplo" aria-label="Exemplo">
            <span className="pz-bolha cliente">Vocês fazem limpeza de ar-condicionado?</span>
            <span className="pz-bolha ia"><mark>Oi, Renata! Aqui é a Carla, da Climatiza.</mark> <mark>Fazemos sim, a limpeza completa leva cerca de uma hora por aparelho.</mark> <mark>É para casa ou para empresa?</mark></span>
          </div>
          <p className="pz-note" style={{ marginTop: 10 }}>Exemplo com empresa fictícia.</p>
        </div>
      )}

      {passo === 2 && (
        <div className="pz-licao-passo" key={`p2-${cena}`}>
          <h2>Treino: cliente {cena + 1} de {CENAS.length}.</h2>
          <p>Qual resposta você mandaria? Escolha uma e veja o porquê.</p>
          <div className="pz-cena">
            <small>{atual.contexto}</small>
            <span className="pz-bolha cliente" style={{ animation: "none", display: "inline-block" }}>{atual.cliente}</span>
          </div>
          <div className="pz-opcoes" role="group" aria-label="Respostas possíveis">
            {atual.opcoes.map((o, i) => {
              const estado = escolhida === null ? "" : i === atual.certa ? " certa" : i === escolhida ? " errada" : "";
              return (
                <button
                  key={i}
                  type="button"
                  className={`pz-opcao${estado}`}
                  disabled={escolhida !== null}
                  aria-pressed={escolhida === i}
                  onClick={() => setRespostas((r) => r.map((x, j) => (j === cena ? i : x)))}
                >
                  <i aria-hidden="true">{estado === " certa" ? "✓" : estado === " errada" ? "✕" : String.fromCharCode(65 + i)}</i>
                  <span>{o.txt}</span>
                </button>
              );
            })}
          </div>
          {escolhida !== null && (
            <div className="pz-retorno" role="status">
              <b>{escolhida === atual.certa ? "Boa escolha." : "Quase. A melhor era a marcada em verde."}</b>
              <p>{atual.opcoes[escolhida].porque}</p>
              {escolhida !== atual.certa && <p><b style={{ display: "inline", fontSize: "inherit" }}>Por que a verde funciona:</b> {atual.opcoes[atual.certa].porque}</p>}
            </div>
          )}
        </div>
      )}

      {passo === 3 && (
        <div className="pz-licao-passo" key="p3">
          <h2>Seu roteiro, pronto para copiar.</h2>
          <p>Troque o que está entre colchetes pelo seu caso e deixe salvo nas respostas rápidas do WhatsApp Business.</p>
          {ROTEIROS.map((t) => (
            <div key={t.titulo} className="pz-roteiro">
              <div className="pz-roteiro-topo">
                <b>{t.titulo}</b>
                <button type="button" className="pz-copiar" onClick={() => copiar(t)}>{copiado === t.titulo ? "Copiado" : "Copiar"}</button>
              </div>
              <p>{t.txt}</p>
            </div>
          ))}
        </div>
      )}

      {passo === TOTAL && (
        <div className="pz-licao-passo" key="fim">
          <h2>Aula concluída.</h2>
          <div className="pz-placar">
            <div className="pz-placar-anel" style={{ ["--v" as string]: (acertos / CENAS.length) * 100 }}><span>{acertos}/{CENAS.length}</span></div>
            <div>
              <b>{acertos === CENAS.length ? "Gabaritou o treino." : acertos >= 2 ? "Bom começo. O método já está na sua mão." : "Agora você sabe onde a conversa trava."}</b>
              <p>Acolha, responda, avance. Use os roteiros hoje e repare quantas conversas passam a andar.</p>
            </div>
          </div>
          <div className="pz-licao-bloco">
            <b>E quando ninguém está no WhatsApp às 22h?</b>
            <p>A Liz, a IA de atendimento da Kyron, responde com este mesmo método, no tom da sua empresa, de madrugada e no domingo, e passa a conversa para o vendedor certo com todo o histórico.</p>
            <div className="pz-actions" style={{ marginTop: 20 }}>
              <button type="button" className="pz-btn pz-btn-primary" onClick={() => abrirDemo("Aula aberta concluída", "Atendimento e WhatsApp")}>Ver a Liz na demonstração</button>
              <a className="pz-btn pz-btn-glass" href="/cursos">Treinar a minha equipe</a>
            </div>
          </div>
          <p className="pz-center" style={{ marginTop: 22 }}>
            <button type="button" className="pz-link" style={{ border: 0, background: "none", cursor: "pointer", font: "inherit" }} onClick={() => { setPasso(0); setCena(0); setRespostas(CENAS.map(() => null)); }}>Refazer a aula</button>
          </p>
        </div>
      )}

      {passo < TOTAL && (
        <div className="pz-licao-nav">
          <button
            type="button"
            className="pz-btn pz-btn-glass"
            disabled={passo === 0 && cena === 0}
            style={passo === 0 ? { visibility: "hidden" } : undefined}
            onClick={() => {
              if (passo === 2 && cena > 0) setCena(cena - 1);
              else setPasso(passo - 1);
            }}
          >
            Voltar
          </button>
          <button
            type="button"
            className="pz-btn pz-btn-primary"
            disabled={passo === 2 && escolhida === null}
            onClick={() => {
              if (passo === 2 && cena < CENAS.length - 1) setCena(cena + 1);
              else setPasso(passo + 1);
            }}
          >
            {passo === 0 ? "Começar" : passo === 2 && cena < CENAS.length - 1 ? "Próximo cliente" : passo === 3 ? "Concluir a aula" : "Continuar"}
          </button>
        </div>
      )}
    </div>
  );
}
