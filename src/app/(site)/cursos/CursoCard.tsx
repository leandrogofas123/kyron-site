import Link from "next/link";

import type { CursoVitrine } from "@/lib/academy/cursos";
import { formatarPreco } from "@/lib/academy/regras-puras";

/** Cartão da vitrine — o mesmo nos dois temas, usando os tokens do site. */
export function CursoCard({ curso }: { curso: CursoVitrine }) {
  return (
    <Link
      href={`/cursos/${curso.slug}`}
      className="group flex h-full flex-col rounded-[1.25rem] border border-[var(--kyron-hairline)] bg-kyron-graphite p-fluid-md transition-all hover:-translate-y-0.5 hover:border-kyron-blue/60"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="kyron-label text-fluid-2xs tracking-[0.14em] text-kyron-blue">{curso.categoria}</span>
        {curso.emBreve ? (
          <span className="rounded-full border border-[var(--kyron-hairline-strong)] px-2.5 py-0.5 text-[0.75rem] text-kyron-silver">Em breve</span>
        ) : curso.destaque ? (
          <span className="rounded-full bg-kyron-blue px-2.5 py-0.5 text-[0.75rem] font-semibold text-kyron-on-blue">Destaque</span>
        ) : null}
      </div>
      <h3 className="kyron-display mt-fluid-xs text-fluid-lg leading-tight text-kyron-white">{curso.titulo}</h3>
      {curso.subtitulo && <p className="mt-fluid-2xs text-fluid-sm text-kyron-silver">{curso.subtitulo}</p>}
      <p className="mt-fluid-sm text-fluid-2xs text-kyron-silver/70">
        {[curso.cargaHoraria, curso.formato].filter(Boolean).join(" · ") || "Online"}
      </p>
      <div className="mt-auto flex items-end justify-between gap-2 pt-fluid-md">
        {curso.emBreve || !curso.precoCentavos ? (
          <span className="text-fluid-sm text-kyron-silver">Avise-me quando abrir</span>
        ) : (
          <span>
            {curso.precoDeCentavos && <s className="mr-2 text-fluid-2xs text-kyron-silver/60">{formatarPreco(curso.precoDeCentavos)}</s>}
            <b className="kyron-display text-fluid-lg text-kyron-white">{formatarPreco(curso.precoCentavos)}</b>
          </span>
        )}
        <span className="text-fluid-sm font-semibold text-kyron-blue transition-transform group-hover:translate-x-0.5">Ver curso →</span>
      </div>
    </Link>
  );
}
