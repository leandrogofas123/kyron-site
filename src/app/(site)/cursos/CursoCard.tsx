import Link from "next/link";

import type { CursoVitrine } from "@/lib/academy/cursos";
import { formatarPreco } from "@/lib/academy/regras-puras";

/** Cartão da vitrine, no mesmo desenho dos painéis da página (tokens do site, claro e escuro). */
export function CursoCard({ curso }: { curso: CursoVitrine }) {
  const semPreco = curso.emBreve || !curso.precoCentavos;
  return (
    <Link href={`/cursos/${curso.slug}`} className="kv-card">
      <span className="kv-card-top">
        <span className="kv-card-cat">{curso.categoria}</span>
        {curso.emBreve ? <span className="kv-badge">Em breve</span> : curso.destaque ? <span className="kv-badge on">Destaque</span> : null}
      </span>
      <b className="kv-card-title">{curso.titulo}</b>
      {curso.subtitulo && <span className="kv-card-sub">{curso.subtitulo}</span>}
      {curso.cargaHoraria && <span className="kv-card-meta">{curso.cargaHoraria}</span>}
      <span className="kv-card-foot">
        {semPreco || curso.precoCentavos === null ? (
          <span className="kv-card-sub">Avise-me quando abrir</span>
        ) : (
          <span>
            {curso.precoDeCentavos && <s>{formatarPreco(curso.precoDeCentavos)}</s>}
            <b className="kv-card-price">{formatarPreco(curso.precoCentavos)}</b>
          </span>
        )}
        <span className="kv-card-go">Ver curso</span>
      </span>
    </Link>
  );
}
