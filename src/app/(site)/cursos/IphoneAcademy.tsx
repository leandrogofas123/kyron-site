/**
 * O app da Kyron Academy dentro de um iPhone, desenhado só com HTML e SVG.
 * É a tela "Hoje" de verdade (anéis, continuar, revisão do dia), em versão
 * estática para a vitrine. Nada aqui é clicável: é ilustração.
 */
export function IphoneAcademy() {
  const aneis = [
    { r: 62, cor: "var(--kv-ring-1)", fim: 0.72 },
    { r: 45, cor: "var(--kv-ring-2)", fim: 0.55 },
    { r: 28, cor: "var(--kv-ring-3)", fim: 0.86 },
  ];
  return (
    <figure className="kv-phone" aria-label="Tela Hoje do app da Kyron Academy no iPhone">
      <div className="kv-phone-frame">
        <div className="kv-phone-screen">
          <div className="kv-status" aria-hidden="true">
            <span>9:41</span>
            <span className="kv-island" />
            <span className="kv-status-icons"><i /><i /><i /></span>
          </div>

          <div className="kv-app">
            <p className="kv-app-date">Sexta, 12 de dezembro</p>
            <p className="kv-app-title">Olá, Ana</p>

            <div className="kv-app-card kv-app-summary">
              <svg viewBox="0 0 148 148" className="kv-rings" aria-hidden="true">
                {aneis.map((a, i) => {
                  const c = 2 * Math.PI * a.r;
                  return (
                    <g key={i}>
                      <circle cx="74" cy="74" r={a.r} fill="none" stroke={a.cor} strokeOpacity=".22" strokeWidth="14" />
                      <circle
                        cx="74" cy="74" r={a.r} fill="none" stroke={a.cor} strokeWidth="14" strokeLinecap="round"
                        strokeDasharray={c} strokeDashoffset={c * (1 - a.fim)} transform="rotate(-90 74 74)"
                        className="kv-ring" style={{ ["--kv-c" as string]: c, animationDelay: `${0.25 + i * 0.18}s` }}
                      />
                    </g>
                  );
                })}
              </svg>
              <ul className="kv-legend">
                <li><i style={{ background: "var(--kv-ring-1)" }} /><span>Aprender</span><b>8/11 aulas</b></li>
                <li><i style={{ background: "var(--kv-ring-2)" }} /><span>Evoluir</span><b>340 XP</b></li>
                <li><i style={{ background: "var(--kv-ring-3)" }} /><span>Constância</span><b>6 dias</b></li>
              </ul>
            </div>

            <div className="kv-app-card kv-app-continue">
              <small>Continuar</small>
              <b>Perguntas antes do orçamento</b>
              <span>Módulo 2, 5 minutos</span>
              <span className="kv-app-bar"><i /></span>
            </div>

            <div className="kv-app-card kv-app-review">
              <span className="kv-app-tile" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15"><path d="M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6M17 3v4h-4M7 21v-4h4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span><b>Revisão do dia</b><small>3 perguntas, 2 minutos</small></span>
            </div>
          </div>

          <div className="kv-tabbar" aria-hidden="true">
            <span className="on"><i />Hoje</span>
            <span><i />Trilhas</span>
            <span><i />Revisão</span>
            <span><i />Mais</span>
          </div>
        </div>
      </div>
    </figure>
  );
}
