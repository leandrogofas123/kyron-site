"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { abrirDemo } from "./demo-evento";
import { COM_KYRON, DIA, HOJE, MODULOS, ROTULO_STATUS, VAZAMENTOS } from "./dados";

function querMenosMovimento() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ── Vazamentos: cartões que abrem e mostram a solução ─────────── */
export function Vazamentos({ detalhado = false }: { detalhado?: boolean }) {
  const [aberto, setAberto] = useState<number | null>(null);
  return (
    <div className="pz-vaz">
      {VAZAMENTOS.map((v, i) => (
        <button
          key={v.titulo}
          type="button"
          className="pz-vaz-card pz-luz"
          aria-expanded={aberto === i}
          onClick={() => setAberto((a) => (a === i ? null : i))}
          data-revela=""
          style={{ ["--i" as string]: i }}
        >
          <span className="pz-vaz-num">VAZAMENTO {String(i + 1).padStart(2, "0")}</span>
          <b>{v.titulo}</b>
          <span className="pz-vaz-txt">{v.curto}{detalhado ? ` ${v.longo}` : ""}</span>
          <span className="pz-vaz-sol"><span className="pz-vaz-sol-in"><span className="pz-vaz-txt">{v.solucao}</span></span></span>
          <span className="pz-vaz-mais">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
            {aberto === i ? "Fechar" : "Como a Kyron resolve"}
          </span>
        </button>
      ))}
    </div>
  );
}

/* ── Frase que troca na abertura ───────────────────────────────── */
export function Rotador({ frases }: { frases: readonly string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (querMenosMovimento()) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % frases.length), 2600);
    return () => window.clearInterval(t);
  }, [frases.length]);
  return (
    <span className="pz-rotador" aria-live="off">
      {frases.map((f, k) => <span key={f} className={k === i ? "on" : ""} aria-hidden={k !== i}>{f}</span>)}
    </span>
  );
}

/* ── Contador que sobe quando aparece (o HTML já traz o número final) ── */
export function Contador({ valor, sufixo = "" }: { valor: number; sufixo?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || querMenosMovimento()) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const ini = performance.now();
      const passo = (t: number) => {
        const p = Math.min(1, (t - ini) / 1400);
        const v = Math.round(valor * (1 - Math.pow(1 - p, 3)));
        el.textContent = `${v}${sufixo}`;
        if (p < 1) raf = requestAnimationFrame(passo);
      };
      el.textContent = `0${sufixo}`;
      raf = requestAnimationFrame(passo);
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [valor, sufixo]);
  return <span ref={ref}>{valor}{sufixo}</span>;
}

/* ── Ecossistema: os cinco módulos ligados ao núcleo ───────────── */
const POS = [
  { x: 50, y: 13 }, { x: 87, y: 40 }, { x: 73, y: 85 }, { x: 27, y: 85 }, { x: 13, y: 40 },
];
const LIGA: Record<string, string> = {
  atendimento: "Cada conversa vira lead no CRM, com origem e interesse.",
  crm: "A proposta aprovada vira pedido na gestão, sem redigitar.",
  campo: "A OS concluída avisa o cliente e entra no financeiro.",
  gestao: "Os números do comercial e do financeiro no mesmo painel.",
  academy: "A equipe aprende a usar cada módulo e a vender melhor.",
};

export function Ecossistema({ icones }: { icones: Record<string, React.ReactNode> }) {
  const [ativo, setAtivo] = useState(0);
  const m = MODULOS[ativo];
  return (
    <div className="pz-eco" data-revela="">
      <div className="pz-eco-mapa">
        <svg viewBox="0 0 100 82" preserveAspectRatio="none" aria-hidden="true">
          {POS.map((p, i) => {
            const d = `M50 41 L${p.x} ${p.y * 0.82}`;
            return (
              <g key={i}>
                <path d={d} className={`pz-eco-linha${i === ativo ? " on" : ""}`} vectorEffect="non-scaling-stroke" />
                <circle r="0.9" className="pz-eco-pulso">
                  <animateMotion dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" path={`M${p.x} ${p.y * 0.82} L50 41`} />
                </circle>
              </g>
            );
          })}
        </svg>
        <div className="pz-eco-centro"><KyMarca /></div>
        {MODULOS.map((x, i) => (
          <button
            key={x.id} type="button" className="pz-eco-no" aria-pressed={i === ativo}
            style={{ left: `${POS[i].x}%`, top: `${POS[i].y}%` }}
            onClick={() => setAtivo(i)} onMouseEnter={() => setAtivo(i)}
          >
            <i style={{ background: x.cor }}>{icones[x.id]}</i>
            <span>{x.nome}</span>
          </button>
        ))}
      </div>
      <div className="pz-eco-info">
        <div key={m.id} className="pz-eco-troca">
          <span className={`pz-status ${m.status}`}>{ROTULO_STATUS[m.status]}</span>
          <h3 className="pz-h3" style={{ fontSize: 24 }}>{m.frase}</h3>
          <p className="pz-sub" style={{ margin: 0 }}>{m.longo}</p>
          <ul>{m.itens.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="pz-eco-liga"><b>Como se liga:</b> {LIGA[m.id]}</p>
          <div>
            <button type="button" className="pz-btn pz-btn-primary pz-btn-sm" onClick={() => abrirDemo(`Ecossistema: ${m.nome}`, m.prioridade)}>Ver na demonstração</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function KyMarca() {
  return (
    <svg viewBox="-24 -24 609 376" width="52" aria-label="Kyron" role="img">
      <path fill="#7cff00" fillRule="evenodd" d="M0 327 18 327 51 293 52 189 120 189 215 327 277 327 165 163 236 60 246 51 298 51 299 111 302 126 310 142 325 157 404 209 404 327 422 327 455 293 455 208 535 156 548 142 555 129 560 108 560 0 541 0 509 33 509 104 504 115 430 163 421 159 362 121 354 114 351 108 350 0 233 0 218 5 213 8 199 23 120 138 52 138 51 0 33 0 1 33Z" />
    </svg>
  );
}

/* ── Raio-X comercial: seis hábitos, resultado na hora ─────────── */
const HABITOS = [
  { t: "Quem chama fora do horário recebe resposta na hora", d: "Inclui noite, sábado e domingo.", acao: "Responda fora do horário. É quando o dono de empresa pesquisa fornecedor. Uma IA treinada, ou ao menos uma mensagem automática com prazo, segura o cliente até a equipe chegar." },
  { t: "Cada negócio tem dono, próximo passo e data", d: "Nada fica só na cabeça do vendedor.", acao: "Dê dono e data a cada negócio. Um funil com próximo passo mostra todo dia quem precisa de retorno." },
  { t: "Toda proposta enviada tem retorno marcado", d: "O follow-up não depende de memória.", acao: "Marque o retorno no momento em que a proposta sai. A maioria das vendas perdidas morre em silêncio depois da proposta." },
  { t: "O histórico do cliente fica na empresa", d: "Se o vendedor sair, a carteira fica.", acao: "Tire a carteira do celular pessoal. Conversas e combinados precisam morar num sistema da empresa." },
  { t: "Você vê o resultado do mês antes de ele acabar", d: "Sem esperar a planilha do dia 10.", acao: "Acompanhe o mês em andamento. Meta, conversão e margem atualizadas deixam você corrigir a rota a tempo." },
  { t: "A equipe treinou vendas nos últimos 90 dias", d: "Atendimento, objeções ou o próprio sistema.", acao: "Treine em doses curtas e frequentes. Sistema sem equipe treinada vira só mais uma tela." },
] as const;

export function RaioX() {
  const [sim, setSim] = useState<boolean[]>(HABITOS.map(() => false));
  const total = sim.filter(Boolean).length;
  const faltam = HABITOS.filter((_, i) => !sim[i]);
  const titulo = total === 6 ? "Operação redonda." : total >= 4 ? "Boa base, com vazamentos pontuais." : total >= 2 ? "Dinheiro escapando em mais de um ponto." : "A venda depende de sorte e memória.";
  return (
    <div className="pz-raio" data-revela="">
      <ul className="pz-raio-lista">
        {HABITOS.map((h, i) => (
          <li key={h.t}>
            <span id={`raio-${i}`}><b>{h.t}</b><small>{h.d}</small></span>
            <button
              type="button" role="switch" className="pz-switch" aria-checked={sim[i]} aria-labelledby={`raio-${i}`}
              onClick={() => setSim((a) => a.map((x, j) => (j === i ? !x : x)))}
            />
          </li>
        ))}
      </ul>
      <div className="pz-raio-res" aria-live="polite">
        <div className="pz-medidor">
          <div className="pz-anel" style={{ ["--g" as string]: `${(total / 6) * 360}deg` }}><span>{total}/6</span></div>
          <div><b>{titulo}</b><p>Ligue o que a sua empresa já faz hoje. O resultado muda na hora.</p></div>
        </div>
        {faltam.length > 0 ? (
          <ul className="pz-raio-acoes">
            {faltam.slice(0, 3).map((h) => <li key={h.t}><b>Próximo passo:</b> {h.acao}</li>)}
          </ul>
        ) : (
          <ul className="pz-raio-acoes"><li><b>Próximo passo:</b> com a base pronta, o ganho agora vem de automatizar o que já funciona e medir por vendedor.</li></ul>
        )}
        <button type="button" className="pz-btn pz-btn-sm" onClick={() => abrirDemo(`Raio-X comercial: ${total} de 6`)}>Quero o diagnóstico completo</button>
      </div>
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
  const mover = (dir: number) => trilho.current?.scrollBy({ left: dir * 290, behavior: querMenosMovimento() ? "auto" : "smooth" });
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
          <h3 className="pz-h2" style={{ marginTop: 16 }}>{m.frase}</h3>
          <p className="pz-sub">{m.longo}</p>
          <ul>{m.itens.map((i) => <li key={i}>{i}</li>)}</ul>
          <div className="pz-actions">
            <button type="button" className="pz-btn pz-btn-primary" onClick={() => abrirDemo(`Sistemas: ${m.nome}`, m.prioridade)}>Ver {m.nome.toLowerCase().startsWith("kyron") ? "a Academy" : "este módulo"} na demonstração</button>
          </div>
        </div>
        <div className="pz-painel-mod-tela"><TelaModulo id={m.id} /></div>
      </div>
    </div>
  );
}
