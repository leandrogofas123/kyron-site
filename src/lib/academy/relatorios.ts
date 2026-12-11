import "server-only";

import { db } from "../db";
import { empresaPadrao } from "./dados";
import { chaveDia, sequenciaVigente, situacaoAluno, type SituacaoAluno } from "./regras-puras";

/** Aluno = papel CLIENTE aprovado (equipe e master ficam fora das médias). */
const FILTRO_ALUNO = { aprovado: true, papeis: { some: { papel: { chave: "CLIENTE" } } } };

/**
 * Relatórios da Kyron Academy — leitura pura, sem efeito colateral.
 * Cobre o que o doc pede: conclusão média por trilha, aula com mais
 * abandono, alunos inativos 7/14/30 dias. Ranking fica de fora de propósito
 * (recomendação do doc: só ligar com 15+ alunos ativos).
 */

export async function conclusaoPorTrilha() {
  const empresa = await empresaPadrao();
  const trilhas = await db.trilha.findMany({
    where: { empresaId: empresa.id, status: { not: "ARQUIVADO" } },
    orderBy: { ordem: "asc" },
    include: { modulos: { include: { aulas: { where: { status: "PUBLICADO" } } } } },
  });
  const alunosAprovados = await db.usuario.count({ where: FILTRO_ALUNO });

  return Promise.all(
    trilhas.map(async (t) => {
      const aulaIds = t.modulos.flatMap((m) => m.aulas.map((a) => a.id));
      if (aulaIds.length === 0 || alunosAprovados === 0) {
        return { id: t.id, nome: t.nome, nivel: t.nivel, status: t.status, conclusaoMedia: 0, aulas: aulaIds.length };
      }
      const concluidas = await db.progresso.count({ where: { aulaId: { in: aulaIds }, status: "CONCLUIDA", usuario: FILTRO_ALUNO } });
      const possivel = aulaIds.length * alunosAprovados;
      return {
        id: t.id, nome: t.nome, nivel: t.nivel, status: t.status,
        conclusaoMedia: possivel ? Math.round((concluidas / possivel) * 100) : 0,
        aulas: aulaIds.length,
      };
    }),
  );
}

export async function aulasComMaisAbandono(limite = 5) {
  const aulas = await db.aula.findMany({
    where: { status: "PUBLICADO" },
    select: { id: true, titulo: true, modulo: { select: { nome: true, trilha: { select: { nome: true } } } } },
  });
  if (aulas.length === 0) return [];

  const linhas = await Promise.all(
    aulas.map(async (a) => {
      const [iniciadas, concluidas] = await Promise.all([
        db.progresso.count({ where: { aulaId: a.id } }),
        db.progresso.count({ where: { aulaId: a.id, status: "CONCLUIDA" } }),
      ]);
      const abandono = iniciadas > 0 ? Math.round((1 - concluidas / iniciadas) * 100) : 0;
      return {
        id: a.id, titulo: a.titulo, modulo: a.modulo.nome, trilha: a.modulo.trilha.nome,
        iniciadas, concluidas, abandono,
      };
    }),
  );

  return linhas.filter((l) => l.iniciadas > 0).sort((a, b) => b.abandono - a.abandono).slice(0, limite);
}

export async function alunosInativos() {
  const hoje = new Date();
  const cortes = { d7: new Date(hoje), d14: new Date(hoje), d30: new Date(hoje) };
  cortes.d7.setDate(cortes.d7.getDate() - 7);
  cortes.d14.setDate(cortes.d14.getDate() - 14);
  cortes.d30.setDate(cortes.d30.getDate() - 30);

  const [total, comPerfil, inativos7, inativos14, inativos30] = await Promise.all([
    db.usuario.count({ where: FILTRO_ALUNO }),
    db.alunoPerfil.count({ where: { usuario: FILTRO_ALUNO, ultimoAcessoEm: { not: null } } }),
    db.alunoPerfil.count({ where: { usuario: FILTRO_ALUNO, ultimoAcessoEm: { lt: cortes.d7 } } }),
    db.alunoPerfil.count({ where: { usuario: FILTRO_ALUNO, ultimoAcessoEm: { lt: cortes.d14 } } }),
    db.alunoPerfil.count({ where: { usuario: FILTRO_ALUNO, ultimoAcessoEm: { lt: cortes.d30 } } }),
  ]);

  return { total, nuncaComecou: total - comPerfil, inativos7, inativos14, inativos30 };
}

export type LinhaAluno = {
  id: number; nome: string; email: string;
  situacao: SituacaoAluno; ultimoEstudo: Date | null;
  aulasConcluidas: number; aulasTotal: number; percentual: number;
  xp: number; nivel: string; sequencia: number; certificados: number;
};

const PRIORIDADE: Record<SituacaoAluno, number> = { inativo: 0, atencao: 1, "nunca-comecou": 2, "em-dia": 3 };

/**
 * Uma linha por aluno — o que o gestor usa para cobrar e elogiar. Ordem:
 * quem precisa de atenção primeiro (inativo, atenção, nunca começou), depois
 * do menor para o maior progresso.
 */
export async function progressoPorAluno(): Promise<LinhaAluno[]> {
  const empresa = await empresaPadrao();
  const agora = new Date();
  const [alunos, aulas] = await Promise.all([
    db.usuario.findMany({
      where: FILTRO_ALUNO,
      select: { id: true, nome: true, email: true, alunoPerfil: true },
      orderBy: { nome: "asc" },
    }),
    db.aula.findMany({
      where: { status: "PUBLICADO", modulo: { status: "PUBLICADO", trilha: { empresaId: empresa.id, status: "PUBLICADO" } } },
      select: { id: true },
    }),
  ]);
  if (alunos.length === 0) return [];

  const aulaIds = aulas.map((a) => a.id);
  const ids = alunos.map((a) => a.id);
  const [concluidas, certificados] = await Promise.all([
    aulaIds.length
      ? db.progresso.groupBy({ by: ["usuarioId"], where: { usuarioId: { in: ids }, aulaId: { in: aulaIds }, status: "CONCLUIDA" }, _count: { _all: true } })
      : Promise.resolve([] as { usuarioId: number; _count: { _all: number } }[]),
    db.certificado.groupBy({ by: ["usuarioId"], where: { usuarioId: { in: ids } }, _count: { _all: true } }),
  ]);
  const feitasPor = new Map(concluidas.map((c) => [c.usuarioId, c._count._all]));
  const certPor = new Map(certificados.map((c) => [c.usuarioId, c._count._all]));

  return alunos
    .map((a) => {
      const p = a.alunoPerfil;
      const feitas = feitasPor.get(a.id) ?? 0;
      const ultimo = p?.ultimoAcessoEm ?? null;
      return {
        id: a.id, nome: a.nome, email: a.email,
        situacao: situacaoAluno(ultimo, agora), ultimoEstudo: ultimo,
        aulasConcluidas: feitas, aulasTotal: aulaIds.length,
        percentual: aulaIds.length ? Math.round((feitas / aulaIds.length) * 100) : 0,
        xp: p?.xpTotal ?? 0, nivel: p?.nivel ?? "Recruta",
        sequencia: sequenciaVigente({ streak: p?.streakDias ?? 0, ultimoAcessoEm: ultimo, congeladoEm: p?.congelaStreakAte ?? null, agora }),
        certificados: certPor.get(a.id) ?? 0,
      };
    })
    .sort((x, y) => PRIORIDADE[x.situacao] - PRIORIDADE[y.situacao] || x.percentual - y.percentual || x.nome.localeCompare(y.nome));
}

export const ROTULO_SITUACAO: Record<SituacaoAluno, string> = {
  "nunca-comecou": "Nunca começou", "em-dia": "Em dia", atencao: "Sem estudar há 8+ dias", inativo: "Inativo há 15+ dias",
};

/** Data do último estudo em dd/mm/aaaa (dia de São Paulo). */
export function dataEstudo(d: Date | null): string {
  if (!d) return "—";
  const [a, m, dia] = chaveDia(d).split("-");
  return `${dia}/${m}/${a}`;
}
