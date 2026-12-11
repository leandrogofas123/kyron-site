/**
 * Regras puras da Kyron Academy — SEM Prisma, e-mail ou qualquer efeito
 * colateral. Extraídas de progresso.ts de propósito: são a parte com
 * cobertura de teste automatizado (ver tests/academy-regras.test.mjs).
 * A lógica com banco continua só verificada manualmente — ver checklist.
 *
 * DIA DE ESTUDO = dia no fuso de São Paulo. O servidor (Railway) roda em UTC;
 * antes, quem estudava depois das 21h tinha a atividade contada no dia
 * seguinte — sequência e "3 aulas no mesmo dia" saíam erradas.
 */

export const NIVEIS = [
  { nome: "Recruta", minXp: 0 },
  { nome: "Operador", minXp: 200 },
  { nome: "Especialista", minXp: 600 },
  { nome: "Hunter", minXp: 1200 },
] as const;

export function nivelPorXp(xp: number): string {
  let atual: string = NIVEIS[0].nome;
  for (const n of NIVEIS) if (xp >= n.minXp) atual = n.nome;
  return atual;
}

/** Próximo nível e quanto falta — para barras de progresso. */
export function progressoNivel(xp: number) {
  const nome = nivelPorXp(xp);
  const i = NIVEIS.findIndex((n) => n.nome === nome);
  const atual = NIVEIS[i];
  const proximo = i + 1 < NIVEIS.length ? NIVEIS[i + 1] : null;
  if (!proximo) return { atual: atual.nome as string, proximo: null, faltam: 0, percentual: 100 };
  const faixa = proximo.minXp - atual.minXp;
  return {
    atual: atual.nome as string,
    proximo: proximo.nome as string | null,
    faltam: proximo.minXp - xp,
    percentual: Math.max(0, Math.min(100, Math.round(((xp - atual.minXp) / faixa) * 100))),
  };
}

export const FUSO_ACADEMY = "America/Sao_Paulo";

const formatoDia = new Intl.DateTimeFormat("en-CA", {
  timeZone: FUSO_ACADEMY, year: "numeric", month: "2-digit", day: "2-digit",
});

/** "AAAA-MM-DD" do instante no fuso de São Paulo. */
export function chaveDia(d: Date): string {
  return formatoDia.format(d);
}

/** Nº de dias desde 1970 do dia (São Paulo) — permite diferença entre dias. */
function numeroDia(d: Date): number {
  const [a, m, dia] = chaveDia(d).split("-").map(Number);
  return Math.round(Date.UTC(a, m - 1, dia) / 86_400_000);
}

/** Quantos dias de calendário (São Paulo) separam `a` de `b` (b − a). */
export function diasEntre(a: Date, b: Date): number {
  return numeroDia(b) - numeroDia(a);
}

export const mesmoDia = (a: Date, b: Date) => chaveDia(a) === chaveDia(b);

/** true se `b` é exatamente o dia seguinte a `a` (no fuso de São Paulo). */
export const diaSeguinte = (a: Date, b: Date) => diasEntre(a, b) === 1;

/**
 * Início do dia de `agora` em São Paulo, como instante UTC. São Paulo está
 * em UTC−3 o ano todo (sem horário de verão desde 2019).
 */
export function inicioDoDia(agora: Date): Date {
  return new Date(`${chaveDia(agora)}T00:00:00-03:00`);
}

const mesmoMes = (a: Date, b: Date) => chaveDia(a).slice(0, 7) === chaveDia(b).slice(0, 7);

type EntradaSequencia = { streak: number; ultimoAcessoEm: Date | null; congeladoEm: Date | null; agora: Date };

/**
 * Próximo valor da sequência ao registrar atividade em `agora`.
 * - Mesmo dia: não muda (contaDia = false: XP do dia já foi dado).
 * - Dia seguinte: +1.
 * - Faltou exatamente 1 dia e o congelamento do mês está livre: mantém a
 *   sequência (+1 pelo dia de hoje) e gasta o congelamento.
 * - Qualquer outro furo: recomeça em 1.
 * `congeladoEm` = QUANDO o congelamento foi usado pela última vez (campo
 * AlunoPerfil.congelaStreakAte, que nunca era preenchido) — 1 por mês.
 */
export function proximaSequencia(p: EntradaSequencia): { streak: number; usouCongelamento: boolean; contaDia: boolean } {
  const { streak, ultimoAcessoEm, congeladoEm, agora } = p;
  if (!ultimoAcessoEm) return { streak: 1, usouCongelamento: false, contaDia: true };
  const gap = diasEntre(ultimoAcessoEm, agora);
  if (gap <= 0) return { streak, usouCongelamento: false, contaDia: false };
  if (gap === 1) return { streak: streak + 1, usouCongelamento: false, contaDia: true };
  const congelamentoLivre = !congeladoEm || !mesmoMes(congeladoEm, agora);
  if (gap === 2 && streak > 0 && congelamentoLivre) {
    return { streak: streak + 1, usouCongelamento: true, contaDia: true };
  }
  return { streak: 1, usouCongelamento: false, contaDia: true };
}

/**
 * Sequência que o aluno VÊ. O perfil guarda o último valor; se ele já furou
 * (último estudo antes de ontem, sem congelamento que salve), mostrar
 * "12 dias seguidos" seria mentira — mostra 0.
 */
export function sequenciaVigente(p: EntradaSequencia): number {
  if (!p.ultimoAcessoEm || p.streak <= 0) return 0;
  const gap = diasEntre(p.ultimoAcessoEm, p.agora);
  if (gap <= 1) return p.streak;
  const congelamentoLivre = !p.congeladoEm || !mesmoMes(p.congeladoEm, p.agora);
  if (gap === 2 && congelamentoLivre) return p.streak; // ainda dá para salvar hoje
  return 0;
}

/** Hash simples e estável (FNV-1a) — para sortear sem Math.random. */
function hash(texto: string): number {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Perguntas da Revisão do dia (repetição espaçada): escolhe `quantidade` ids
 * de forma estável para o aluno e o dia — recarregar a página não troca as
 * perguntas, e amanhã vem outra combinação.
 */
export function escolherPerguntasDoDia(ids: readonly number[], usuarioId: number, dia: string, quantidade = 3): number[] {
  return [...new Set(ids)]
    .map((id) => ({ id, peso: hash(`${usuarioId}:${dia}:${id}`) }))
    .sort((a, b) => a.peso - b.peso || a.id - b.id)
    .slice(0, quantidade)
    .map((x) => x.id);
}

/** XP da Revisão do dia: 5 por acerto, +5 se acertar todas. */
export function xpRevisao(acertos: number, total: number): number {
  if (total <= 0) return 0;
  return acertos * 5 + (acertos === total ? 5 : 0);
}

export type SituacaoAluno = "nunca-comecou" | "em-dia" | "atencao" | "inativo";

/** Situação do aluno para o gestor: sem atividade, até 7 dias, 8–14, 15+. */
export function situacaoAluno(ultimoAcessoEm: Date | null, agora: Date): SituacaoAluno {
  if (!ultimoAcessoEm) return "nunca-comecou";
  const dias = diasEntre(ultimoAcessoEm, agora);
  if (dias <= 7) return "em-dia";
  if (dias <= 14) return "atencao";
  return "inativo";
}

/** Escapa um campo para CSV (separador ;, padrão do Excel em pt-BR). */
export function campoCsv(valor: string | number | null | undefined): string {
  const texto = valor === null || valor === undefined ? "" : String(valor);
  // Evita fórmula injetada ao abrir no Excel (=, +, -, @ no início).
  const seguro = /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
  return /[";\n\r]/.test(seguro) ? `"${seguro.replace(/"/g, '""')}"` : seguro;
}

/**
 * Link de checkout de curso: só https, para nunca virar javascript: ou um
 * endereço sem criptografia na página de venda.
 */
export function checkoutValido(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url.trim());
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}

/** Centavos → "R$ 1.234,56". */
export function formatarPreco(centavos: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(centavos / 100);
}

/** "197", "197,00", "1.297,90", "R$ 97" → centavos. Vazio ou inválido → null. */
export function precoParaCentavos(texto: string | null | undefined): number | null {
  if (!texto) return null;
  const limpo = texto.replace(/[R$\s]/g, "").replace(/\./g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(limpo)) return null;
  return Math.round(Number(limpo) * 100);
}
