"use client";

import { useMemo, useRef, useState } from "react";

import { abrirDemo } from "./demo-evento";
import { COM_KYRON, DIA, HOJE, MODULOS, ROTULO_STATUS, VAZAMENTOS } from "./dados";

function querMenosMovimento() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ── iPhone com a conversa acontecendo ─────────────────────────── */
const CONVERSA = [
  { de: "cliente", txt: "Oi! Vocês fazem a manutenção do ar da loja? Temos 6 aparelhos" },
  { de: "ia", txt: "Fazemos sim! Para 6 aparelhos, o ideal é o plano preventivo com PMOC. Posso agendar uma visita técnica gratuita na segunda às 9h ou às 14h?" },
  { de: "cliente", txt: "14h fica ótimo" },
  { de: "ia", txt: "Agendado. Segunda, 14h. O Rafael vai até vocês. Me passa o endereço da loja?" },
] as const;

// Linha do tempo da conversa, em segundos. É CSS puro (atrasos de animação):
// roda sem esperar o JavaScript e respeita "reduzir movimento".
const LINHA = [
  { tipo: "msg", i: 0, t: 0.9 },
  { tipo: "dig", t: 2.0 },
  { tipo: "msg", i: 1, t: 3.5 },
  { tipo: "msg", i: 2, t: 5.6 },
  { tipo: "dig", t: 6.6 },
  { tipo: "msg", i: 3, t: 8.1 },
] as const;
const T_NOTIF = 9.2;

export function FoneAoVivo() {
  const [rodada, setRodada] = useState(0);
  return (
    <div className="pz-fone" key={rodada}>
      <div className="pz-fone-moldura">
        <div className="pz-fone-tela">
          <div className="pz-fone-status"><span>22:47</span><span className="pz-fone-ilha" /><span>5G</span></div>
          <div className="pz-fone-topo">
            <span className="pz-fone-av">L</span>
            <span><b>Liz, atendimento</b><small>online agora</small></span>
          </div>
          <div className="pz-chat">
            <span className="pz-chat-hora">Sábado, 22:47</span>
            {LINHA.map((e, k) =>
              e.tipo === "msg" ? (
                <span key={k} className={`pz-bolha ${CONVERSA[e.i].de}`} style={{ animationDelay: `${e.t}s` }}>{CONVERSA[e.i].txt}</span>
              ) : (
                <span key={k} className="pz-digitando" style={{ animationDelay: `${e.t}s` }} aria-hidden="true"><i /><i /><i /></span>
              ),
            )}
          </div>
          <div className="pz-fone-entrada">Mensagem</div>
        </div>
      </div>
      <div className="pz-notif" style={{ animationDelay: `${T_NOTIF}s` }}>
        <i>KY</i>
        <span><b>Lead quente no CRM</b><small>Loja Central Calçados. Visita seg. 14h com o Rafael</small></span>
      </div>
      <p className="pz-fone-legenda">
        Demonstração com dados fictícios.
        <button type="button" className="pz-fone-repetir" onClick={() => setRodada((r) => r + 1)}>Ver de novo</button>
      </p>
    </div>
  );
}

/* ── Cartões de vazamento que viram ────────────────────────────── */
export function Vazamentos({ detalhado = false }: { detalhado?: boolean }) {
  const [virados, setVirados] = useState<boolean[]>(VAZAMENTOS.map(() => false));
  return (
    <div className="pz-vaz">
      {VAZAMENTOS.map((v, i) => (
        <button
          key={v.titulo}
          type="button"
          className="pz-vaz-card"
          aria-pressed={virados[i]}
          aria-label={virados[i] ? `${v.titulo} Como a Kyron resolve: ${v.solucao}` : `${v.titulo} Toque para ver como a Kyron resolve.`}
          onClick={() => setVirados((a) => a.map((x, j) => (j === i ? !x : x)))}
          style={detalhado ? { minHeight: 340 } : undefined}
        >
          <span className="pz-vaz-face pz-vaz-frente" aria-hidden={virados[i]}>
            <span className="pz-vaz-num">Vazamento {i + 1}</span>
            <b>{v.titulo}</b>
            <p>{v.curto}{detalhado ? ` ${v.longo}` : ""}</p>
            <small>Toque para ver a solução</small>
          </span>
          <span className="pz-vaz-face pz-vaz-verso" aria-hidden={!virados[i]}>
            <span className="pz-vaz-num">Como a Kyron resolve</span>
            <b>{v.solucao}</b>
            <small>Toque para voltar</small>
          </span>
        </button>
      ))}
    </div>
  );
}

/* ── Calculadora: quanto custa responder tarde ─────────────────── */
const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const PERDA_PELA_DEMORA = 0.5;

function Controle({ rotulo, valor, exibe, min, max, passo, onChange }: {
  rotulo: string; valor: number; exibe: string; min: number; max: number; passo: number; onChange: (v: number) => void;
}) {
  const p = ((valor - min) / (max - min)) * 100;
  return (
    <div className="pz-calc-campo">
      <label>
        <span>{rotulo}</span>
        <b>{exibe}</b>
      </label>
      <input
        className="pz-slider" type="range" min={min} max={max} step={passo} value={valor}
        aria-label={rotulo} aria-valuetext={exibe}
        style={{ ["--p" as string]: `${p}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export function Calculadora() {
  const [contatos, setContatos] = useState(300);
  const [fora, setFora] = useState(38);
  const [conversao, setConversao] = useState(12);
  const [ticket, setTicket] = useState(4000);

  const r = useMemo(() => {
    const tarde = Math.round((contatos * fora) / 100);
    const vendas = (tarde * conversao) / 100;
    const perdidas = vendas * PERDA_PELA_DEMORA;
    return { tarde, vendas, perdidas, mes: perdidas * ticket, ano: perdidas * ticket * 12 };
  }, [contatos, fora, conversao, ticket]);

  return (
    <div className="pz-calc">
      <div className="pz-calc-campos">
        <Controle rotulo="Contatos por mês (WhatsApp, Instagram, site)" valor={contatos} exibe={contatos.toLocaleString("pt-BR")} min={20} max={2000} passo={10} onChange={setContatos} />
        <Controle rotulo="Quantos chegam fora do horário" valor={fora} exibe={`${fora}%`} min={5} max={70} passo={1} onChange={setFora} />
        <Controle rotulo="De cada 100 contatos, quantos compram" valor={conversao} exibe={`${conversao}`} min={1} max={50} passo={1} onChange={setConversao} />
        <Controle rotulo="Valor médio de uma venda" valor={ticket} exibe={reais(ticket)} min={100} max={50000} passo={100} onChange={setTicket} />
      </div>
      <div className="pz-calc-res" aria-live="polite">
        <p className="pz-calc-rotulo">Venda em risco por responder tarde</p>
        <p className="pz-calc-valor">{reais(r.mes)}</p>
        <p className="pz-calc-por">por mês, ou {reais(r.ano)} por ano</p>
        <ul className="pz-calc-linhas">
          <li>Contatos respondidos só no dia seguinte <b>{r.tarde.toLocaleString("pt-BR")}</b></li>
          <li>Vendas que eles gerariam <b>{r.vendas.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}</b></li>
          <li>Hipótese de perda pela demora <b>50%</b></li>
        </ul>
        <button type="button" className="pz-btn" onClick={() => abrirDemo("Calculadora de vazamento", "Atendimento e WhatsApp")}>
          Quero o diagnóstico com os meus números
        </button>
        <p className="pz-calc-aviso">
          Simulação com os números que você informou e uma hipótese fixa: metade das vendas desses contatos se perde pela demora.
          Não é promessa de resultado. No diagnóstico, a gente mede com os dados reais da sua operação.
        </p>
      </div>
    </div>
  );
}

/* ── Um dia na operação: trilho de notificações ────────────────── */
export function DiaOperacao() {
  const trilho = useRef<HTMLDivElement>(null);
  const mover = (dir: number) => trilho.current?.scrollBy({ left: dir * 346, behavior: querMenosMovimento() ? "auto" : "smooth" });
  return (
    <div>
      <div className="pz-dia" ref={trilho} tabIndex={0} aria-label="Um dia na operação, das 7h40 às 23h">
        {DIA.map((e) => (
          <article key={e.hora} className="pz-dia-item">
            <div className="pz-dia-topo"><i>L</i>{e.area}<span>{e.hora}</span></div>
            <b>{e.titulo}</b>
            <p>{e.texto}</p>
            <em>✓ {e.feito}</em>
          </article>
        ))}
      </div>
      <div className="pz-dia-ctrl">
        <span className="pz-note" style={{ marginRight: "auto", alignSelf: "center" }}>Exemplo ilustrativo de um dia com a Liz.</span>
        <button type="button" className="pz-redondo" onClick={() => mover(-1)} aria-label="Voltar no dia">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
        </button>
        <button type="button" className="pz-redondo" onClick={() => mover(1)} aria-label="Avançar no dia">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}

/* ── Hoje × Com a Kyron ────────────────────────────────────────── */
export function Compara() {
  const [kyron, setKyron] = useState(true);
  const lista = kyron ? COM_KYRON : HOJE;
  return (
    <div className="pz-center">
      <div className="pz-seg" role="group" aria-label="Comparar">
        <button type="button" aria-pressed={!kyron} onClick={() => setKyron(false)}>Hoje</button>
        <button type="button" aria-pressed={kyron} onClick={() => setKyron(true)}>Com a Kyron</button>
      </div>
      <div className={`pz-compara ${kyron ? "kyron" : "hoje"}`} style={{ textAlign: "left" }}>
        <ul key={String(kyron)}>
          {lista.map((t) => <li key={t}><i aria-hidden="true">{kyron ? "✓" : "✕"}</i>{t}</li>)}
        </ul>
      </div>
    </div>
  );
}

/* ── Sistemas: módulos em abas, cada um com a sua tela ─────────── */
function TelaModulo({ id }: { id: string }) {
  if (id === "atendimento") {
    return (
      <div className="pz-tela">
        <div className="pz-tela-barra"><i /><i /><i /><span>Caixa de entrada · IA ativa</span></div>
        <div className="pz-tela-corpo">
          <div className="pz-linha"><span>Loja Central Calçados<br /><small>WhatsApp · Sábado 22:47</small></span><span className="ok">Visita agendada</span></div>
          <div className="pz-linha"><span>Ana, Instagram<br /><small>Direct · 19:20</small></span><span className="ok">Respondido em 38 s</span></div>
          <div className="pz-linha"><span>Carlos, Mercado Bom Preço<br /><small>WhatsApp · 18:05</small></span><span>Passou para o Rafael</span></div>
        </div>
        <p className="pz-tela-legenda">Demonstração com dados fictícios.</p>
      </div>
    );
  }
  if (id === "crm") {
    return (
      <div className="pz-tela">
        <div className="pz-tela-barra"><i /><i /><i /><span>Funil comercial · R$ 412.300 em negociação</span></div>
        <div className="pz-tela-corpo">
          <div className="pz-linha"><span>Mercado Bom Preço<br /><small>Proposta · R$ 47.200</small></span><span className="ok">Retornar hoje</span></div>
          <div className="pz-linha"><span>Agro Rio Pardo<br /><small>Qualificação · R$ 61.500</small></span><span>Rafael</span></div>
          <div className="pz-linha"><span>Supermercado Vale Verde<br /><small>Fechado · R$ 24.900</small></span><span className="ok">Ganho</span></div>
        </div>
        <p className="pz-tela-legenda">Demonstração com dados fictícios.</p>
      </div>
    );
  }
  if (id === "campo") {
    return (
      <div className="pz-tela">
        <div className="pz-tela-barra"><i /><i /><i /><span>OS 2.418 · Preventiva PMOC</span></div>
        <div className="pz-tela-corpo">
          <div className="pz-linha"><span>Limpeza dos filtros</span><span className="ok">✓</span></div>
          <div className="pz-linha"><span>Verificação do dreno</span><span className="ok">✓</span></div>
          <div className="pz-linha"><span>Medição de corrente</span><span className="ok">✓</span></div>
          <div className="pz-linha"><span>Foto final e assinatura do cliente</span><small>pendente</small></div>
        </div>
        <p className="pz-tela-legenda">Demonstração com dados fictícios. Módulo sob projeto.</p>
      </div>
    );
  }
  if (id === "gestao") {
    return (
      <div className="pz-tela">
        <div className="pz-tela-barra"><i /><i /><i /><span>Indicadores · Dezembro parcial</span></div>
        <div className="pz-tela-corpo">
          <div className="pz-linha"><span>Faturamento</span><span className="ok">R$ 318.640</span></div>
          <div className="pz-linha"><span>Margem bruta</span><span>34,8%</span></div>
          <div className="pz-linha"><span>A receber em 30 dias</span><span>R$ 142.300</span></div>
          <div className="pz-linha"><span>Meta do mês</span><span className="ok">74%</span></div>
        </div>
        <p className="pz-tela-legenda">Demonstração com dados fictícios.</p>
      </div>
    );
  }
  return (
    <div className="pz-tela">
      <div className="pz-tela-barra"><i /><i /><i /><span>Kyron Academy · Juliana, vendedora</span></div>
      <div className="pz-tela-corpo">
        <div className="pz-linha"><span>Atendimento que converte</span><span className="ok">100%</span></div>
        <div className="pz-linha"><span>Negociação e objeções</span><span>72%</span></div>
        <div className="pz-linha"><span>Usando o CRM no dia a dia</span><span>40%</span></div>
      </div>
      <p className="pz-tela-legenda">Demonstração com dados fictícios.</p>
    </div>
  );
}

export function ModulosEmAbas() {
  const [ativo, setAtivo] = useState<string>(MODULOS[0].id);
  const m = MODULOS.find((x) => x.id === ativo) ?? MODULOS[0];
  return (
    <div>
      <div className="pz-abas" role="tablist" aria-label="Módulos">
        {MODULOS.map((x) => (
          <button key={x.id} type="button" role="tab" id={`aba-${x.id}`} aria-selected={x.id === ativo} aria-controls="painel-modulo" onClick={() => setAtivo(x.id)}>
            {x.nome}
          </button>
        ))}
      </div>
      <div className="pz-painel-mod" role="tabpanel" id="painel-modulo" aria-labelledby={`aba-${m.id}`} key={m.id}>
        <div>
          <span className={`pz-status ${m.status}`}>{ROTULO_STATUS[m.status]}</span>
          <h3 className="pz-h2" style={{ marginTop: 16, fontSize: "clamp(28px, 3.4vw, 44px)" }}>{m.frase}</h3>
          <p className="pz-sub">{m.longo}</p>
          <ul>{m.itens.map((i) => <li key={i}>{i}</li>)}</ul>
          <div className="pz-actions">
            <button type="button" className="pz-btn pz-btn-primary" onClick={() => abrirDemo(`Sistemas: ${m.nome}`, m.prioridade)}>Ver {m.nome.toLowerCase().startsWith("kyron") ? "a Academy" : "este módulo"} na demonstração</button>
          </div>
        </div>
        <TelaModulo id={m.id} />
      </div>
    </div>
  );
}
