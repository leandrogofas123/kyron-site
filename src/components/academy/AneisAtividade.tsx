/**
 * Anéis de atividade (como o app Fitness do iPhone). Três anéis concêntricos,
 * de fora para dentro: aprender (aulas concluídas), evoluir (XP até o próximo
 * nível) e constância (dias seguidos, meta de 7). Puro SVG, sem JavaScript.
 */
const ANEIS = [
  { r: 70, cls: "1" },
  { r: 51, cls: "2" },
  { r: 32, cls: "3" },
] as const;

export function AneisAtividade({ valores, tamanho = 164, rotulo }: { valores: [number, number, number]; tamanho?: number; rotulo: string }) {
  return (
    <svg className="ax-rings" viewBox="0 0 164 164" width={tamanho} height={tamanho} role="img" aria-label={rotulo}>
      <g transform="rotate(-90 82 82)">
        {ANEIS.map(({ r, cls }, i) => {
          const c = 2 * Math.PI * r;
          const p = Math.max(0, Math.min(1, valores[i]));
          // Um anel "vazio" ainda mostra um ponto, como no Fitness.
          const offset = p === 0 ? c - 0.01 : c * (1 - p);
          return (
            <g key={cls}>
              <circle className={`t${cls}`} cx="82" cy="82" r={r} strokeWidth="16" />
              <circle
                className={`v${cls}`} cx="82" cy="82" r={r} strokeWidth="16"
                strokeDasharray={c} strokeDashoffset={offset}
                style={{ ["--ax-ring-full" as string]: `${c}` }}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** Anel pequeno para cartões (progresso de uma trilha). */
export function MiniAnel({ percentual }: { percentual: number }) {
  const r = 11;
  const c = 2 * Math.PI * r;
  return (
    <svg className="ax-mini-ring" viewBox="0 0 30 30" aria-hidden="true">
      <g transform="rotate(-90 15 15)">
        <circle className="bg" cx="15" cy="15" r={r} />
        <circle className="fg" cx="15" cy="15" r={r} strokeDasharray={c} strokeDashoffset={c * (1 - Math.max(0, Math.min(100, percentual)) / 100)} />
      </g>
    </svg>
  );
}
