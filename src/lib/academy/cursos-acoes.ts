"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { exigirPermissao } from "../auth/service";
import { auditar } from "../core/audit";
import { db } from "../db";
import { gerarSlug } from "../format";
import { checkoutValido, precoParaCentavos } from "./regras-puras";

/**
 * Administração dos cursos da vitrine (/erp/academy/cursos). Mesmo padrão das
 * trilhas: permissão real, auditoria e nada de excluir — só arquivar.
 */

type Estado = { erro?: string; ok?: boolean } | null;

async function slugUnicoCurso(titulo: string, ignorarId?: number): Promise<string> {
  const base = gerarSlug(titulo) || "curso";
  let slug = base, n = 1;
  while (true) {
    const existente = await db.curso.findUnique({ where: { slug } });
    if (!existente || existente.id === ignorarId) return slug;
    n += 1; slug = `${base}-${n}`;
  }
}

const texto = (form: FormData, campo: string) => String(form.get(campo) ?? "").trim() || null;

export async function acaoSalvarCurso(_estado: Estado, form: FormData): Promise<Estado> {
  const eu = await exigirPermissao("academy.conteudo.gerenciar");

  const id = form.get("id") ? Number(form.get("id")) : null;
  const titulo = String(form.get("titulo") ?? "").trim();
  if (titulo.length < 3) return { erro: "Informe o nome do curso." };

  const precoTexto = texto(form, "preco");
  const precoCentavos = precoParaCentavos(precoTexto);
  if (precoTexto && precoCentavos === null) return { erro: "Preço inválido. Use, por exemplo, 197 ou 197,00." };
  const precoDeTexto = texto(form, "precoDe");
  const precoDeCentavos = precoParaCentavos(precoDeTexto);
  if (precoDeTexto && precoDeCentavos === null) return { erro: "Preço “de” inválido." };
  if (precoDeCentavos !== null && precoCentavos !== null && precoDeCentavos <= precoCentavos) {
    return { erro: "O preço “de” precisa ser maior que o preço de venda (ou fique vazio)." };
  }

  const checkoutTexto = texto(form, "checkoutUrl");
  const checkoutUrl = checkoutValido(checkoutTexto);
  if (checkoutTexto && !checkoutUrl) return { erro: "O link de pagamento precisa começar com https://" };

  const garantia = Number(form.get("garantiaDias") ?? 7);
  if (!Number.isInteger(garantia) || garantia < 7 || garantia > 365) {
    return { erro: "Garantia: mínimo de 7 dias (direito de arrependimento do Código de Defesa do Consumidor)." };
  }

  const trilhaId = form.get("trilhaId") ? Number(form.get("trilhaId")) : null;

  const dados = {
    titulo,
    subtitulo: texto(form, "subtitulo"),
    categoria: texto(form, "categoria") ?? "Vendas",
    descricao: texto(form, "descricao"),
    paraQuem: texto(form, "paraQuem"),
    aprendizados: texto(form, "aprendizados"),
    ementa: texto(form, "ementa"),
    cargaHoraria: texto(form, "cargaHoraria"),
    formato: texto(form, "formato"),
    precoCentavos,
    precoDeCentavos,
    parcelamento: texto(form, "parcelamento"),
    checkoutUrl,
    garantiaDias: garantia,
    emBreve: form.get("emBreve") === "on",
    destaque: form.get("destaque") === "on",
    ordem: Number(form.get("ordem") ?? 0) || 0,
    trilhaId: trilhaId && Number.isInteger(trilhaId) ? trilhaId : null,
  };

  const slug = await slugUnicoCurso(titulo, id ?? undefined);
  const salvo = id
    ? await db.curso.update({ where: { id }, data: { ...dados, slug } })
    : await db.curso.create({ data: { ...dados, slug, status: "RASCUNHO" } });

  await auditar({
    ator: { tipo: "usuario", id: eu.id, nome: eu.nome },
    modulo: "erp",
    acao: id ? "editar-curso" : "criar-curso",
    entidade: "Curso",
    entidadeId: salvo.id,
    depois: dados,
  });

  revalidatePath("/erp/academy/cursos");
  revalidatePath("/cursos");
  revalidatePath(`/cursos/${salvo.slug}`);
  if (!id) redirect(`/erp/academy/cursos/${salvo.id}?salvo=1`);
  return { ok: true };
}

/**
 * Publicar exige o curso pronto para a vitrine: ou marcado "em breve" (sem
 * botão de compra), ou com preço e link de pagamento. Evita botão de comprar
 * que não leva a lugar nenhum.
 */
export async function acaoMudarStatusCurso(id: number, status: "RASCUNHO" | "PUBLICADO" | "ARQUIVADO") {
  const eu = await exigirPermissao(status === "ARQUIVADO" ? "academy.conteudo.arquivar" : "academy.conteudo.publicar");
  const curso = await db.curso.findUnique({ where: { id } });
  if (!curso) redirect("/erp/academy/cursos");

  if (status === "PUBLICADO" && !curso.emBreve && (!curso.precoCentavos || !checkoutValido(curso.checkoutUrl))) {
    redirect(`/erp/academy/cursos/${id}?erro=publicar`);
  }

  await db.curso.update({
    where: { id },
    data: { status, ...(status === "PUBLICADO" ? { publicadoEm: new Date() } : {}) },
  });
  await auditar({
    ator: { tipo: "usuario", id: eu.id, nome: eu.nome },
    modulo: "erp",
    acao: status === "PUBLICADO" ? "publicar-curso" : status === "ARQUIVADO" ? "arquivar-curso" : "despublicar-curso",
    entidade: "Curso",
    entidadeId: id,
  });
  revalidatePath("/erp/academy/cursos");
  revalidatePath("/cursos");
  revalidatePath(`/cursos/${curso.slug}`);
  redirect(status === "ARQUIVADO" ? "/erp/academy/cursos" : `/erp/academy/cursos/${id}`);
}
