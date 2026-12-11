import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";

import { BadgeStatus } from "@/components/erp/academy/AcoesStatus";
import { CursoForm } from "@/components/erp/academy/CursoForm";
import { compravel, getCursoAdmin } from "@/lib/academy/cursos";
import { acaoMudarStatusCurso } from "@/lib/academy/cursos-acoes";
import { getTrilhasAdmin } from "@/lib/academy/dados";
import { exigirPermissao } from "@/lib/auth/service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Curso · Kyron Academy" };

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ erro?: string; salvo?: string }> };

export default async function ErpCursoPage({ params, searchParams }: Props) {
  await exigirPermissao("academy.conteudo.gerenciar");
  const { id } = await params;
  const { erro, salvo } = await searchParams;
  const novo = id === "novo";
  const curso = novo ? null : await getCursoAdmin(Number(id));
  if (!novo && !curso) notFound();
  const trilhas = (await getTrilhasAdmin()).filter((t) => t.status !== "ARQUIVADO").map((t) => ({ id: t.id, nome: t.nome, status: t.status }));

  const botao = "kyron-label rounded-kyron-sm border border-[var(--kyron-hairline-strong)] px-fluid-sm py-fluid-2xs text-fluid-2xs text-kyron-silver hover:text-kyron-white";

  return (
    <div className="max-w-[56rem]">
      <Link href="/erp/academy/cursos" className="mb-fluid-sm inline-flex items-center gap-fluid-2xs text-fluid-2xs text-kyron-silver/70 hover:text-kyron-white">
        <ArrowLeft size={13} /> Cursos à venda
      </Link>

      <div className="mb-fluid-md flex flex-wrap items-center justify-between gap-fluid-sm">
        <div className="flex items-center gap-fluid-sm">
          <h1 className="kyron-display text-fluid-xl text-kyron-white">{curso?.titulo ?? "Novo curso"}</h1>
          {curso && <BadgeStatus status={curso.status} />}
        </div>
        {curso && (
          <div className="flex flex-wrap items-center gap-fluid-2xs">
            {curso.status === "PUBLICADO" ? (
              <>
                <a href={`/cursos/${curso.slug}`} target="_blank" className={`${botao} inline-flex items-center gap-1`}>Ver página <ExternalLink size={12} /></a>
                <form action={acaoMudarStatusCurso.bind(null, curso.id, "RASCUNHO")}><button type="submit" className={botao}>Tirar da vitrine</button></form>
              </>
            ) : (
              <form action={acaoMudarStatusCurso.bind(null, curso.id, "PUBLICADO")}>
                <button type="submit" className="kyron-label rounded-kyron-sm bg-kyron-blue px-fluid-sm py-fluid-2xs text-fluid-2xs text-kyron-on-blue">Publicar na vitrine</button>
              </form>
            )}
            <form action={acaoMudarStatusCurso.bind(null, curso.id, "ARQUIVADO")}><button type="submit" className={botao}>Arquivar</button></form>
          </div>
        )}
      </div>

      {erro === "publicar" && (
        <p role="alert" className="mb-fluid-sm rounded-kyron-sm border border-[var(--kyron-amber,#d9902f)]/40 p-fluid-sm text-fluid-2xs text-[var(--kyron-amber,#d9902f)]">
          Para publicar, informe preço e link de pagamento, ou marque “Em breve” (o curso aparece sem botão de compra).
        </p>
      )}
      {salvo && <p role="status" className="mb-fluid-sm text-fluid-2xs text-emerald-400">Curso criado como rascunho. Ele só aparece no site quando você publicar.</p>}
      {curso && curso.status !== "PUBLICADO" && (
        <p className="mb-fluid-sm text-fluid-2xs text-kyron-silver/60">
          Rascunho: só a equipe vê. {compravel(curso) ? "Pronto para vender." : curso.emBreve ? "Vai aparecer como “em breve”." : "Falta preço e link de pagamento para vender."}
        </p>
      )}

      <CursoForm curso={curso} trilhas={trilhas} />
    </div>
  );
}
