import "server-only";

import { db } from "../db";
import { SITE_URL } from "../kyron/site";
import { enviarTemplate } from "../notificacao/servico";
import {
  chaveDia, diaSeguinte, escolherPerguntasDoDia, inicioDoDia, mesmoDia, NIVEIS, nivelPorXp,
  proximaSequencia, xpRevisao,
} from "./regras-puras";

/**
 * Progresso, XP e streak do aluno (Kyron Academy V2).
 *
 * Regras não negociáveis (docs/KYRON-ACADEMY-V2-ESTRUTURA.md §2 e §6):
 * - XP nasce SEMPRE de EventoXP (ledger). Nunca somar direto no perfil.
 * - Concluir aula exige ≥90% assistido (antifraude: clique sem tempo é rejeitado).
 * - Streak: 1 congelamento por mês; XP de "dia com atividade" só 1x/dia.
 * - "Dia" é sempre o dia de São Paulo (regras-puras.ts), não o do servidor.
 *
 * NIVEIS/nivelPorXp/mesmoDia/diaSeguinte vêm de regras-puras.ts (sem Prisma
 * nem e-mail) — é a parte com teste automatizado (tests/academy-regras.test.mjs).
 */
export { NIVEIS, nivelPorXp, mesmoDia, diaSeguinte };

/** Garante que o perfil existe; devolve-o. */
async function perfilDoAluno(usuarioId: number) {
  return db.alunoPerfil.upsert({
    where: { usuarioId },
    update: {},
    create: { usuarioId },
  });
}

/** Concede XP via ledger e atualiza o cache do perfil (xpTotal, nível). */
async function concederXp(usuarioId: number, tipo: string, xp: number, refTipo?: string, refId?: number) {
  await db.eventoXP.create({ data: { usuarioId, tipo, xp, refTipo, refId } });
  const perfil = await perfilDoAluno(usuarioId);
  const xpTotal = perfil.xpTotal + xp;
  await db.alunoPerfil.update({
    where: { usuarioId },
    data: { xpTotal, nivel: nivelPorXp(xpTotal) },
  });
}

/**
 * Marca atividade do dia: streak +1 (dia seguinte), congelamento (1x/mês,
 * quando faltou exatamente 1 dia) ou reinício. Concede +5 XP na 1ª atividade
 * do dia, com bônus ×1,2 a partir de 7 dias seguidos. A regra está em
 * `proximaSequencia` (regras-puras.ts, com teste).
 */
async function marcarAtividadeDoDia(usuarioId: number) {
  const perfil = await perfilDoAluno(usuarioId);
  const agora = new Date();
  const r = proximaSequencia({
    streak: perfil.streakDias,
    ultimoAcessoEm: perfil.ultimoAcessoEm,
    congeladoEm: perfil.congelaStreakAte, // campo guarda QUANDO o congelamento foi usado
    agora,
  });
  if (!r.contaDia) return; // já contabilizado hoje

  const xpDia = r.streak >= 7 ? Math.round(5 * 1.2) : 5;
  await db.alunoPerfil.update({
    where: { usuarioId },
    data: {
      streakDias: r.streak,
      ultimoAcessoEm: agora,
      ...(r.usouCongelamento ? { congelaStreakAte: agora } : {}),
    },
  });
  await concederXp(usuarioId, "streak", xpDia);
}

export async function registrarHeartbeat(usuarioId: number, aulaId: number, segundos: number) {
  const aula = await db.aula.findUnique({ where: { id: aulaId }, select: { duracaoMin: true, status: true } });
  if (!aula || aula.status !== "PUBLICADO") return null;

  const segundosTotais = Math.max(0, Math.floor(segundos));
  const duracaoSeg = Math.max(1, aula.duracaoMin * 60);
  const percentual = Math.min(100, Math.round((segundosTotais / duracaoSeg) * 100));

  const existente = await db.progresso.findUnique({ where: { usuarioId_aulaId: { usuarioId, aulaId } } });
  const jaConcluida = existente?.status === "CONCLUIDA";

  await db.progresso.upsert({
    where: { usuarioId_aulaId: { usuarioId, aulaId } },
    update: jaConcluida
      ? {} // não retrocede status nem reduz o assistido de uma aula já concluída
      : {
          segundosAssistidos: Math.max(existente?.segundosAssistidos ?? 0, segundosTotais),
          percentual: Math.max(existente?.percentual ?? 0, percentual),
          status: "EM_ANDAMENTO",
        },
    create: {
      usuarioId, aulaId,
      segundosAssistidos: segundosTotais, percentual, status: "EM_ANDAMENTO",
    },
  });

  await marcarAtividadeDoDia(usuarioId);
  return { percentual };
}

export type ResultadoConclusao = { ok: true; xpGanho: number } | { ok: false; motivo: string };

/** Conclui a aula. Vídeo exige ≥90% assistido (heartbeat); os demais formatos aceitam o clique direto. */
export async function concluirAula(usuarioId: number, aulaId: number): Promise<ResultadoConclusao> {
  const aula = await db.aula.findUnique({ where: { id: aulaId } });
  if (!aula || aula.status !== "PUBLICADO") return { ok: false, motivo: "Aula não disponível." };

  const existente = await db.progresso.findUnique({ where: { usuarioId_aulaId: { usuarioId, aulaId } } });
  if (existente?.status === "CONCLUIDA") return { ok: true, xpGanho: 0 }; // idempotente

  if (aula.tipo === "VIDEO" && (existente?.percentual ?? 0) < 90) {
    return { ok: false, motivo: "Assista ao menos 90% do vídeo para concluir." };
  }

  await db.progresso.upsert({
    where: { usuarioId_aulaId: { usuarioId, aulaId } },
    update: { status: "CONCLUIDA", percentual: 100, concluidoEm: new Date() },
    create: { usuarioId, aulaId, status: "CONCLUIDA", percentual: 100, concluidoEm: new Date(), segundosAssistidos: 0 },
  });

  await concederXp(usuarioId, "aula", aula.xp, "Aula", aula.id);
  await marcarAtividadeDoDia(usuarioId);
  await verificarModuloETrilhaCompletos(usuarioId, aula.moduloId);
  await verificarConquistas(usuarioId);

  return { ok: true, xpGanho: aula.xp };
}

/** Bônus de +30 XP ao concluir todas as aulas publicadas de um módulo, e +100 (+certificado) ao concluir a trilha. */
async function verificarModuloETrilhaCompletos(usuarioId: number, moduloId: number) {
  const modulo = await db.modulo.findUnique({
    where: { id: moduloId },
    include: { aulas: { where: { status: "PUBLICADO" } }, trilha: true },
  });
  if (!modulo || modulo.aulas.length === 0) return;

  const progressos = await db.progresso.findMany({
    where: { usuarioId, aulaId: { in: modulo.aulas.map((a) => a.id) }, status: "CONCLUIDA" },
  });
  if (progressos.length < modulo.aulas.length) return;

  const jaBonificado = await db.eventoXP.findFirst({
    where: { usuarioId, tipo: "modulo", refTipo: "Modulo", refId: moduloId },
  });
  if (!jaBonificado) await concederXp(usuarioId, "modulo", 30, "Modulo", moduloId);

  // trilha completa?
  const modulosDaTrilha = await db.modulo.findMany({
    where: { trilhaId: modulo.trilhaId, status: "PUBLICADO" },
    include: { aulas: { where: { status: "PUBLICADO" } } },
  });
  const todasAulas = modulosDaTrilha.flatMap((m) => m.aulas);
  if (todasAulas.length === 0) return;

  const concluidasNaTrilha = await db.progresso.count({
    where: { usuarioId, aulaId: { in: todasAulas.map((a) => a.id) }, status: "CONCLUIDA" },
  });
  if (concluidasNaTrilha < todasAulas.length) return;

  const jaBonificadaTrilha = await db.eventoXP.findFirst({
    where: { usuarioId, tipo: "trilha", refTipo: "Trilha", refId: modulo.trilhaId },
  });
  if (!jaBonificadaTrilha) {
    await concederXp(usuarioId, "trilha", 100, "Trilha", modulo.trilhaId);
    await emitirCertificado(usuarioId, modulo.trilhaId);
    const trilhasConcluidas = await db.certificado.count({ where: { usuarioId } });
    await concederConquistasPorCriterio(usuarioId, "trilha-completa", trilhasConcluidas);
    // "Trajetória Completa" (seed) usa o critério no plural — antes nunca era avaliado.
    await concederConquistasPorCriterio(usuarioId, "trilhas-completas", trilhasConcluidas);
  }
}

/**
 * Idempotente: se já existe certificado para essa trilha, não duplica (e não
 * reenvia o e-mail). Notificação é best-effort — nunca derruba a emissão.
 */
export async function emitirCertificado(usuarioId: number, trilhaId: number) {
  const existente = await db.certificado.findUnique({ where: { usuarioId_trilhaId: { usuarioId, trilhaId } } });
  if (existente) return existente;

  const codigo = `KY-${trilhaId}-${usuarioId}-${Date.now().toString(36).toUpperCase()}`;
  const certificado = await db.certificado.create({ data: { usuarioId, trilhaId, codigo } });

  const [usuario, trilha] = await Promise.all([
    db.usuario.findUnique({ where: { id: usuarioId }, select: { nome: true, email: true } }),
    db.trilha.findUnique({ where: { id: trilhaId }, select: { nome: true } }),
  ]);
  if (usuario?.email) {
    void enviarTemplate("certificado-emitido", usuario.email, {
      nome: usuario.nome,
      trilha: trilha?.nome ?? null,
      codigo,
      link: `${SITE_URL}/validar/${codigo}`,
    });
  }

  return certificado;
}

/** Concede XP fora do fluxo automático (override do admin — ver src/lib/academy/acoes.ts). */
export async function concederXpManual(usuarioId: number, xp: number) {
  await concederXp(usuarioId, "manual", xp);
}

export async function concederConquistaPorId(usuarioId: number, conquistaId: number) {
  await db.conquistaAluno.upsert({
    where: { usuarioId_conquistaId: { usuarioId, conquistaId } },
    update: {},
    create: { usuarioId, conquistaId },
  });
}

export async function concederConquista(usuarioId: number, slug: string) {
  const conquista = await db.conquista.findUnique({ where: { slug } });
  if (conquista) await concederConquistaPorId(usuarioId, conquista.id);
}

/**
 * Motor genérico: concede TODA conquista do tipo cujo `criterioValor` já foi
 * atingido — não só as 7 semeadas. Uma conquista nova criada pela interface
 * (/erp/academy/conquistas) é avaliada aqui automaticamente, sem precisar
 * mexer em código.
 */
async function concederConquistasPorCriterio(usuarioId: number, criterioTipo: string, valorAtual: number) {
  const candidatas = await db.conquista.findMany({ where: { criterioTipo, criterioValor: { lte: valorAtual } } });
  for (const c of candidatas) await concederConquistaPorId(usuarioId, c.id);
}

/** Conquistas avaliadas a cada conclusão de aula. */
async function verificarConquistas(usuarioId: number) {
  const totalConcluidas = await db.progresso.count({ where: { usuarioId, status: "CONCLUIDA" } });
  await concederConquistasPorCriterio(usuarioId, "primeira-aula", totalConcluidas);

  const inicioDia = inicioDoDia(new Date());
  const noDia = await db.progresso.count({
    where: { usuarioId, status: "CONCLUIDA", concluidoEm: { gte: inicioDia } },
  });
  await concederConquistasPorCriterio(usuarioId, "aulas-dia", noDia);

  const perfil = await perfilDoAluno(usuarioId);
  await concederConquistasPorCriterio(usuarioId, "streak", perfil.streakDias);
}

/** Nota do quiz e antifraude: no máximo N tentativas por dia. */
export async function responderQuiz(
  usuarioId: number,
  quizId: number,
  respostas: Record<number, number>, // perguntaId -> alternativaId
): Promise<{ ok: true; nota: number; aprovado: boolean } | { ok: false; motivo: string }> {
  const quiz = await db.quiz.findUnique({
    where: { id: quizId },
    include: { perguntas: { include: { alternativas: true } }, aula: true },
  });
  if (!quiz) return { ok: false, motivo: "Quiz não encontrado." };

  const inicioDia = inicioDoDia(new Date());
  const tentativasHoje = await db.tentativaQuiz.count({
    where: { usuarioId, quizId, criadoEm: { gte: inicioDia } },
  });
  if (tentativasHoje >= quiz.tentativasDia) {
    return { ok: false, motivo: `Máximo de ${quiz.tentativasDia} tentativas por dia.` };
  }

  let acertos = 0;
  for (const p of quiz.perguntas) {
    const correta = p.alternativas.find((a) => a.correta);
    if (correta && respostas[p.id] === correta.id) acertos++;
  }
  const nota = quiz.perguntas.length ? Math.round((acertos / quiz.perguntas.length) * 100) : 0;
  const aprovado = nota >= quiz.notaMinima;

  await db.tentativaQuiz.create({ data: { usuarioId, quizId, nota, aprovado } });

  if (aprovado) {
    // A tentativa recém-criada já conta; ===1 = é a primeira aprovação.
    const aprovacoes = await db.tentativaQuiz.count({ where: { usuarioId, quizId, aprovado: true } });
    if (aprovacoes === 1) await concederXp(usuarioId, "quiz", quiz.aula.xp * 2, "Quiz", quiz.id);
    await concederConquistasPorCriterio(usuarioId, "quiz-100", nota);
    await concluirAula(usuarioId, quiz.aulaId);
  }

  return { ok: true, nota, aprovado };
}

/* ------------------------------------------------------------------------ */
/* Revisão do dia — repetição espaçada                                       */
/* ------------------------------------------------------------------------ */
/*
 * 3 perguntas por dia, sorteadas (de forma estável) entre os quizzes das aulas
 * que o aluno JÁ concluiu. Relembrar o que já foi estudado em dias diferentes
 * é o que fixa o conteúdo (efeito de espaçamento + prática de recuperação);
 * é o mecanismo central de plataformas de varejo como Axonify e YOOBIC.
 * XP: 5 por acerto (+5 se gabaritar), uma vez por dia — registrado no ledger
 * como EventoXP tipo "revisao" (refId = acertos). Sem tabela nova.
 */

export type PerguntaRevisao = {
  id: number;
  enunciado: string;
  alternativas: { id: number; texto: string }[];
  aula: { titulo: string; slug: string };
};

async function revisaoFeitaHoje(usuarioId: number, agora: Date) {
  return db.eventoXP.findFirst({
    where: { usuarioId, tipo: "revisao", criadoEm: { gte: inicioDoDia(agora) } },
    select: { xp: true, refId: true },
  });
}

async function idsPerguntasDoDia(usuarioId: number, agora: Date) {
  const pool = await db.quizPergunta.findMany({
    where: {
      alternativas: { some: { correta: true } },
      quiz: { aula: { status: "PUBLICADO", modulo: { status: "PUBLICADO", trilha: { status: "PUBLICADO" } }, progresso: { some: { usuarioId, status: "CONCLUIDA" } } } },
    },
    select: { id: true },
  });
  const ids = pool.map((p) => p.id);
  return { totalDisponivel: ids.length, escolhidas: escolherPerguntasDoDia(ids, usuarioId, chaveDia(agora)) };
}

export async function getRevisaoDoDia(usuarioId: number) {
  const agora = new Date();
  const [feita, { totalDisponivel, escolhidas }] = await Promise.all([
    revisaoFeitaHoje(usuarioId, agora),
    idsPerguntasDoDia(usuarioId, agora),
  ]);
  const linhas = escolhidas.length
    ? await db.quizPergunta.findMany({
        where: { id: { in: escolhidas } },
        include: {
          alternativas: { select: { id: true, texto: true } },
          quiz: { select: { aula: { select: { titulo: true, slug: true } } } },
        },
      })
    : [];
  const porId = new Map(linhas.map((l) => [l.id, l]));
  // Nunca envia qual alternativa é a correta antes da resposta.
  const perguntas: PerguntaRevisao[] = escolhidas.flatMap((id) => {
    const l = porId.get(id);
    return l ? [{ id: l.id, enunciado: l.enunciado, alternativas: l.alternativas, aula: l.quiz.aula }] : [];
  });
  return {
    feitaHoje: Boolean(feita),
    acertosHoje: feita?.refId ?? null,
    xpHoje: feita?.xp ?? null,
    totalDisponivel,
    perguntas,
  };
}

export type ResultadoRevisao =
  | { ok: true; acertos: number; total: number; xpGanho: number; gabarito: { perguntaId: number; corretaId: number | null; acertou: boolean }[] }
  | { ok: false; motivo: string };

export async function responderRevisao(usuarioId: number, respostas: Record<number, number>): Promise<ResultadoRevisao> {
  const agora = new Date();
  if (await revisaoFeitaHoje(usuarioId, agora)) return { ok: false, motivo: "Você já fez a revisão de hoje. Volte amanhã!" };

  const { escolhidas } = await idsPerguntasDoDia(usuarioId, agora);
  if (escolhidas.length === 0) return { ok: false, motivo: "Conclua uma aula com avaliação para liberar a revisão." };

  const corretas = await db.quizAlternativa.findMany({
    where: { perguntaId: { in: escolhidas }, correta: true },
    select: { id: true, perguntaId: true },
  });
  const corretaPorPergunta = new Map(corretas.map((c) => [c.perguntaId, c.id]));
  const gabarito = escolhidas.map((perguntaId) => {
    const corretaId = corretaPorPergunta.get(perguntaId) ?? null;
    return { perguntaId, corretaId, acertou: corretaId !== null && respostas[perguntaId] === corretaId };
  });
  const acertos = gabarito.filter((g) => g.acertou).length;
  const xpGanho = xpRevisao(acertos, escolhidas.length);

  await concederXp(usuarioId, "revisao", xpGanho, "Revisao", acertos);
  await marcarAtividadeDoDia(usuarioId);
  const perfil = await perfilDoAluno(usuarioId);
  await concederConquistasPorCriterio(usuarioId, "streak", perfil.streakDias);

  return { ok: true, acertos, total: escolhidas.length, xpGanho, gabarito };
}
