import "server-only";

import { db } from "../db";
import { checkoutValido } from "./regras-puras";

/**
 * Cursos à venda — vitrine pública em /cursos (menu "Academy" do site).
 *
 * Pagamento "engatilhado": cada curso tem preço e um link de checkout
 * externo (Kiwify, Hotmart, Mercado Pago, Stripe Payment Link…). O site não
 * processa cartão nem guarda chave de pagamento — só leva o comprador ao
 * checkout. Liberar o acesso à trilha depois da compra é o próximo passo
 * (webhook da plataforma → aprovar o aluno), ainda manual: o aluno cria a
 * conta na Academy e a equipe aprova no ERP.
 */

export type CursoVitrine = Awaited<ReturnType<typeof getCursosVitrine>>[number];

/** Linhas de um campo de texto livre (uma por linha, sem vazias). */
export function linhas(texto: string | null | undefined): string[] {
  return (texto ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
}

/** Ementa: "Módulo | o que cobre" por linha. */
export function ementa(texto: string | null | undefined): { titulo: string; detalhe: string | null }[] {
  return linhas(texto).map((l) => {
    const [titulo, ...resto] = l.split("|");
    return { titulo: titulo.trim(), detalhe: resto.join("|").trim() || null };
  });
}

/** O curso pode ser comprado agora? Precisa de preço, link https e não estar "em breve". */
export function compravel(c: { emBreve: boolean; precoCentavos: number | null; checkoutUrl: string | null }): boolean {
  return !c.emBreve && c.precoCentavos !== null && c.precoCentavos > 0 && checkoutValido(c.checkoutUrl) !== null;
}

export async function getCursosVitrine() {
  return db.curso.findMany({
    where: { status: "PUBLICADO" },
    orderBy: [{ destaque: "desc" }, { ordem: "asc" }, { criadoEm: "asc" }],
  });
}

export async function getCursoPublico(slug: string) {
  return db.curso.findFirst({
    where: { slug, status: "PUBLICADO" },
    include: {
      trilha: {
        select: {
          modulos: {
            where: { status: { not: "ARQUIVADO" } },
            orderBy: { ordem: "asc" },
            select: { nome: true, aulas: { where: { status: { not: "ARQUIVADO" } }, orderBy: { ordem: "asc" }, select: { titulo: true, duracaoMin: true } } },
          },
        },
      },
    },
  });
}

export async function getCursosAdmin() {
  return db.curso.findMany({
    where: { status: { not: "ARQUIVADO" } },
    orderBy: [{ status: "asc" }, { ordem: "asc" }, { criadoEm: "asc" }],
    include: { trilha: { select: { id: true, nome: true, status: true } } },
  });
}

export async function getCursoAdmin(id: number) {
  return db.curso.findUnique({ where: { id }, include: { trilha: { select: { id: true, nome: true, status: true } } } });
}
