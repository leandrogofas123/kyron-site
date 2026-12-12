"use client";

import { BarChart3, Bot, Columns3, GraduationCap, Inbox, LayoutDashboard, Settings, Wrench } from "lucide-react";
import { useEffect, useState } from "react";

import { KyronMonograma } from "@/components/marca/KyronLogo";

/**
 * Vitrine da abertura: as telas do sistema numa janela do navegador, com a
 * lateral do app. Troca sozinha a cada 6,5 s (a barra de progresso da aba é a
 * própria animação CSS), pausa com o cursor em cima, e o visitante pode tocar
 * em cada tema. Dados fictícios, marcados na legenda.
 */
const TELAS = [
  { id: "ia", tema: "Atendimento com IA", rota: "/atendimento", menu: 1 },
  { id: "funil", tema: "Funil de vendas", rota: "/funil", menu: 3 },
  { id: "painel", tema: "Indicadores do mês", rota: "/painel", menu: 0 },
  { id: "campo", tema: "Serviço em campo", rota: "/ordens/2418", menu: 5 },
  { id: "academy", tema: "Academy", rota: "/academy/equipe", menu: 6 },
] as const;

const MENU = [LayoutDashboard, Inbox, Bot, Columns3, BarChart3, Wrench, GraduationCap];
const DURACAO = 6500;

function TelaIA() {
  return (
    <div className="mk-chat">
      <div>
        <div className="mk-titulo"><b>Loja Central Calçados</b><small>WhatsApp · sábado 22:47</small></div>
        <div className="mk-conversa">
          <span className="mk-bolha cli" style={{ animationDelay: ".1s" }}>Oi! Vocês fazem a manutenção do ar da loja? Temos 6 aparelhos</span>
          <span className="mk-bolha ia" style={{ animationDelay: ".7s" }}>Fazemos sim! Para 6 aparelhos, o ideal é o plano preventivo com PMOC. Posso agendar uma visita técnica na segunda às 9h ou às 14h?</span>
          <span className="mk-bolha cli" style={{ animationDelay: "1.4s" }}>14h fica ótimo</span>
          <span className="mk-bolha ia" style={{ animationDelay: "2s" }}>Agendado. Segunda, 14h, com o Rafael. Me passa o endereço da loja?</span>
        </div>
      </div>
      <div className="mk-esconde-cel">
        <div className="mk-caixa">
          <small>Ficha criada pela IA</small>
          <div className="mk-lista">
            <div><span>Origem<small>WhatsApp, fora do horário</small></span><span className="mk-tag ia">IA</span></div>
            <div><span>Interesse<small>Preventiva PMOC, 6 aparelhos</small></span><span className="mk-tag">Quente</span></div>
            <div><span>Próximo passo<small>Visita seg. 14h</small></span><span className="mk-tag">Rafael</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TelaFunil() {
  const col = [
    { n: "Novos", v: "R$ 86 mil", c: [["Posto Estrela", "R$ 38.000"], ["Clínica Vida", "R$ 18.900"]] },
    { n: "Qualificação", v: "R$ 121 mil", c: [["Agro Rio Pardo", "R$ 61.500"], ["Hotel Serra", "R$ 22.400"]] },
    { n: "Proposta", v: "R$ 158 mil", c: [["Mercado Bom Preço", "R$ 47.200"], ["Escola Ápice", "R$ 31.000"]], quente: 0 },
    { n: "Fechado", v: "R$ 47 mil", c: [["Vale Verde", "R$ 24.900"], ["Indústria Ferrari", "R$ 9.850"]] },
  ];
  return (
    <div>
      <div className="mk-titulo"><b>Funil comercial</b><small>R$ 412.300 em negociação</small></div>
      <div className="mk-colunas">
        {col.map((c, i) => (
          <div key={c.n} className="mk-coluna">
            <small><span>{c.n}</span><span>{c.v}</span></small>
            {c.c.map(([n, v], j) => (
              <div key={n} className={`mk-cartao${c.quente === j ? " quente" : ""}`} style={{ animationDelay: `${(i * 2 + j) * 0.07}s` }}>
                <b>{n}</b><span>{v}</span>
                {c.quente === j && <div style={{ marginTop: 6 }}><span className="mk-tag alerta">Retornar hoje</span></div>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function TelaPainel() {
  const barras = [38, 46, 41, 55, 62, 58, 71, 79];
  return (
    <div>
      <div className="mk-titulo"><b>Bom dia, Marina</b><small>Dezembro, parcial</small></div>
      <div className="mk-kpis">
        <div><small>Faturamento</small><b>R$ 318 mil</b><em>+11,4%</em></div>
        <div><small>Margem bruta</small><b>34,8%</b><em>acima da meta</em></div>
        <div><small>Conversão</small><b>14,1%</b><em>lead → venda</em></div>
        <div><small>Meta do mês</small><b>74%</b><em>9 dias úteis</em></div>
      </div>
      <div className="mk-grid2">
        <div className="mk-caixa">
          <small>Receita por semana</small>
          <div className="mk-barras">{barras.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.06}s` }} />)}</div>
        </div>
        <div className="mk-caixa mk-esconde-cel">
          <small>Receita por canal</small>
          {[["WhatsApp", 46], ["Indicação", 24], ["Instagram", 18], ["Site", 12]].map(([n, v]) => (
            <div key={n as string} style={{ marginBottom: 10, fontSize: 12.5 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>{n}</span><span>{v}%</span></div>
              <div className="mk-barra-prog"><i style={{ width: `${v}%` }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TelaCampo() {
  return (
    <div className="mk-grid2" style={{ marginTop: 0 }}>
      <div>
        <div className="mk-titulo"><b>OS 2.418 · Preventiva PMOC</b><small>Clima Sul</small></div>
        <div className="mk-lista">
          <div><span>Limpeza dos filtros</span><span className="mk-tag">Feito</span></div>
          <div><span>Verificação do dreno</span><span className="mk-tag">Feito</span></div>
          <div><span>Medição de corrente<small>8,2 A</small></span><span className="mk-tag">Feito</span></div>
          <div><span>Foto final e assinatura</span><span className="mk-tag alerta">Agora</span></div>
        </div>
      </div>
      <div className="mk-caixa mk-esconde-cel">
        <small>Equipamento KY-0193 · etiqueta QR</small>
        <div className="mk-lista">
          <div><span>Split 24.000 BTU<small>Sala 3</small></span></div>
          <div><span>Última visita<small>08/11</small></span></div>
          <div><span>Próxima preventiva<small>gerada pelo PMOC</small></span><span className="mk-tag">Março</span></div>
        </div>
      </div>
    </div>
  );
}

function TelaAcademy() {
  const pessoas = [["Juliana", "Vendedora", 100], ["Rafael", "Técnico comercial", 72], ["Bruna", "Atendimento", 58], ["Diego", "Vendedor", 40]] as const;
  return (
    <div>
      <div className="mk-titulo"><b>Evolução da equipe</b><small>Trilha: Atendimento que converte</small></div>
      <div className="mk-lista">
        {pessoas.map(([n, c, v]) => (
          <div key={n} style={{ display: "block" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>{n}<small>{c}</small></span><span>{v}%</span></div>
            <div className="mk-barra-prog"><i style={{ width: `${v}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

const CONTEUDO: Record<string, React.ReactNode> = {
  ia: <TelaIA />, funil: <TelaFunil />, painel: <TelaPainel />, campo: <TelaCampo />, academy: <TelaAcademy />,
};

export function Vitrine() {
  const [ativo, setAtivo] = useState(0);
  const [sobre, setSobre] = useState(false);
  const [parado, setParado] = useState(false);
  useEffect(() => setParado(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const t = TELAS[ativo];
  return (
    <div className="pz-vitrine" onMouseEnter={() => setSobre(true)} onMouseLeave={() => setSobre(false)}>
      <div className="pz-vitrine-abas" role="tablist" aria-label="Telas do sistema">
        {TELAS.map((x, i) => (
          <button key={x.id} type="button" role="tab" aria-selected={i === ativo} aria-controls="pz-vitrine-tela" onClick={() => setAtivo(i)}>
            {x.tema}
            {i === ativo && !parado && (
              <i key={`${x.id}-${ativo}`} aria-hidden="true"
                onAnimationEnd={() => setAtivo((a) => (a + 1) % TELAS.length)}
                style={{ animationDuration: `${DURACAO}ms`, animationPlayState: sobre ? "paused" : "running" }} />
            )}
          </button>
        ))}
      </div>
      <div className="pz-janela">
        <div className="pz-janela-barra">
          <span className="pz-janela-pontos" aria-hidden="true"><i /><i /><i /></span>
          <span className="pz-janela-url">app.kyroncompany.com{t.rota}</span>
          <span className="pz-janela-vazio" />
        </div>
        <div className="pz-janela-corpo">
          <nav className="pz-janela-menu" aria-hidden="true">
            <KyronMonograma tom="sobreEscuro" className="mb-2 h-[18px] w-auto" />
            {MENU.map((I, i) => <span key={i} className={i === t.menu ? "on" : ""}><I size={16} /></span>)}
            <span style={{ marginTop: "auto" }}><Settings size={16} /></span>
          </nav>
          <div id="pz-vitrine-tela" role="tabpanel" aria-label={t.tema} className="pz-janela-tela">
            <div key={t.id} className="pz-tela-troca">{CONTEUDO[t.id]}</div>
          </div>
        </div>
      </div>
      <p className="pz-legenda">Telas ilustrativas, com dados fictícios.</p>
    </div>
  );
}
