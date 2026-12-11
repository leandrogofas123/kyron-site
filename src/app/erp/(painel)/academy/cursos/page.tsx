import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Plus } from "lucide-react";

import { BadgeStatus } from "@/components/erp/academy/AcoesStatus";
import { compravel, getCursosAdmin } from "@/lib/academy/cursos";
import { formatarPreco } from "@/lib/academy/regras-puras";
import { exigirPermissao } from "@/lib/auth/service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Cursos à venda · Kyron Academy" };

export default async function ErpCursosPage() {
  await exigirPermissao("academy.conteudo.ver");
  const cursos = await getCursosAdmin();
  const publicados = cursos.filter((c) => c.status === "PUBLICADO").length;

  return (
    <>
      <Link href="/erp/academy" className="mb-fluid-sm inline-flex items-center gap-fluid-2xs text-fluid-2xs text-kyron-silver/70 hover:text-kyron-white">
        <ArrowLeft size={13} /> Kyron Academy
      </Link>

      <div className="mb-fluid-lg flex flex-wrap items-end justify-between gap-fluid-sm">
        <div>
          <h1 className="kyron-display text-fluid-xl text-kyron-white">Cursos à venda</h1>
          <p className="max-w-[70ch] text-fluid-2xs text-kyron-silver/60">
            A vitrine pública fica em <a href="/cursos" target="_blank" className="text-kyron-blue hover:underline">/cursos</a> (menu Academy do site). Só aparece o que está Publicado.
            O pagamento é pelo link de checkout de cada curso (Kiwify, Hotmart…). {publicados} publicado(s).
          </p>
        </div>
        <Link href="/erp/academy/cursos/novo"
          className="kyron-label inline-flex items-center gap-fluid-2xs rounded-kyron-sm bg-kyron-blue px-fluid-sm py-fluid-xs text-fluid-2xs text-kyron-on-blue">
          <Plus size={14} /> Novo curso
        </Link>
      </div>

      <div className="overflow-hidden rounded-kyron-md border border-[var(--kyron-hairline)] bg-kyron-graphite">
        {cursos.length === 0 ? (
          <p className="p-fluid-lg text-center text-fluid-sm text-kyron-silver/60">Nenhum curso ainda.</p>
        ) : (
          <ul className="divide-y divide-[var(--kyron-hairline)]">
            {cursos.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center gap-fluid-sm p-fluid-sm">
                <div className="min-w-0 flex-1">
                  <Link href={`/erp/academy/cursos/${c.id}`} className="text-fluid-sm text-kyron-white hover:underline">{c.titulo}</Link>
                  <p className="text-fluid-2xs text-kyron-silver/50">
                    {c.categoria}
                    {c.trilha && <> · trilha {c.trilha.nome}</>}
                    {" · "}
                    {c.emBreve ? "em breve" : c.precoCentavos ? formatarPreco(c.precoCentavos) : "sem preço"}
                    {!c.emBreve && !compravel(c) && " · falta preço ou link de pagamento"}
                  </p>
                </div>
                <BadgeStatus status={c.status} />
                {c.status === "PUBLICADO" && (
                  <a href={`/cursos/${c.slug}`} target="_blank" className="inline-flex items-center gap-1 text-fluid-2xs text-kyron-silver hover:text-kyron-white">
                    Ver página <ExternalLink size={12} />
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
