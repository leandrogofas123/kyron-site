import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";

import {
  alunosInativos, aulasComMaisAbandono, conclusaoPorTrilha, dataEstudo, progressoPorAluno, ROTULO_SITUACAO,
  type LinhaAluno,
} from "@/lib/academy/relatorios";
import { campoCsv } from "@/lib/academy/regras-puras";
import { exigirPermissao } from "@/lib/auth/service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Relatórios · Kyron Academy" };

export default async function ErpAcademyRelatoriosPage() {
  await exigirPermissao("academy.aluno.progresso.ver");

  const [trilhas, abandono, inativos, alunos] = await Promise.all([
    conclusaoPorTrilha(), aulasComMaisAbandono(), alunosInativos(), progressoPorAluno(),
  ]);
  const csv = montarCsv(alunos);

  return (
    <>
      <Link href="/erp/academy" className="mb-fluid-sm inline-flex items-center gap-fluid-2xs text-fluid-2xs text-kyron-silver/70 hover:text-kyron-white">
        <ArrowLeft size={13} /> Kyron Academy
      </Link>

      <div className="mb-fluid-lg">
        <h1 className="kyron-display text-fluid-xl text-kyron-white">Relatórios</h1>
        <p className="text-fluid-2xs text-kyron-silver/60">Conclusão, abandono e engajamento dos alunos aprovados. Equipe e conta master ficam fora das médias.</p>
      </div>

      <div className="mb-fluid-lg grid grid-cols-2 gap-fluid-sm sm:grid-cols-4">
        {[
          ["Alunos aprovados", inativos.total],
          ["Nunca começaram", inativos.nuncaComecou],
          ["Inativos 14 dias", inativos.inativos14],
          ["Inativos 30 dias", inativos.inativos30],
        ].map(([rotulo, valor]) => (
          <div key={rotulo} className="rounded-kyron-md border border-[var(--kyron-hairline)] bg-kyron-graphite p-fluid-sm">
            <p className="kyron-label text-fluid-2xs text-kyron-silver/50">{rotulo}</p>
            <p className="kyron-display mt-fluid-2xs text-fluid-lg text-kyron-white">{valor}</p>
          </div>
        ))}
      </div>

      <div className="mb-fluid-lg overflow-hidden rounded-kyron-md border border-[var(--kyron-hairline)] bg-kyron-graphite">
        <div className="flex flex-wrap items-center justify-between gap-fluid-2xs border-b border-[var(--kyron-hairline)] p-fluid-sm">
          <h2 className="kyron-label text-fluid-xs text-kyron-silver/70">Por aluno · quem precisa de atenção primeiro</h2>
          {alunos.length > 0 && (
            <a
              href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}
              download={`academy-alunos-${new Date().toISOString().slice(0, 10)}.csv`}
              className="kyron-label inline-flex items-center gap-fluid-2xs rounded-kyron-sm border border-[var(--kyron-hairline-strong)] px-fluid-sm py-fluid-2xs text-fluid-2xs text-kyron-silver hover:text-kyron-white"
            >
              <Download size={13} /> Baixar planilha (CSV)
            </a>
          )}
        </div>
        {alunos.length === 0 ? (
          <p className="p-fluid-lg text-center text-fluid-sm text-kyron-silver/60">Nenhum aluno aprovado ainda.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[46rem] text-left text-fluid-2xs">
              <thead className="text-kyron-silver/50">
                <tr>
                  {["Aluno", "Situação", "Progresso", "XP · nível", "Sequência", "Último estudo"].map((c) => (
                    <th key={c} className="kyron-label p-fluid-sm font-normal">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--kyron-hairline)]">
                {alunos.map((a) => (
                  <tr key={a.id}>
                    <td className="p-fluid-sm">
                      <Link href={`/erp/alunos/${a.id}`} className="text-fluid-sm text-kyron-white hover:underline">{a.nome}</Link>
                      <p className="text-kyron-silver/50">{a.email}</p>
                    </td>
                    <td className="p-fluid-sm"><SeloSituacao s={a.situacao} /></td>
                    <td className="p-fluid-sm text-kyron-silver">
                      <span className="text-kyron-white">{a.percentual}%</span> · {a.aulasConcluidas}/{a.aulasTotal} aulas
                      {a.certificados > 0 && <> · {a.certificados} certificado(s)</>}
                    </td>
                    <td className="p-fluid-sm text-kyron-silver">{a.xp} XP · {a.nivel}</td>
                    <td className="p-fluid-sm text-kyron-silver">{a.sequencia} dia(s)</td>
                    <td className="p-fluid-sm text-kyron-silver">{dataEstudo(a.ultimoEstudo)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mb-fluid-lg overflow-hidden rounded-kyron-md border border-[var(--kyron-hairline)] bg-kyron-graphite">
        <h2 className="kyron-label border-b border-[var(--kyron-hairline)] p-fluid-sm text-fluid-xs text-kyron-silver/70">
          Conclusão média por trilha
        </h2>
        {trilhas.length === 0 ? (
          <p className="p-fluid-lg text-center text-fluid-sm text-kyron-silver/60">Nenhuma trilha ainda.</p>
        ) : (
          <ul className="divide-y divide-[var(--kyron-hairline)]">
            {trilhas.map((t) => (
              <li key={t.id} className="flex flex-wrap items-center gap-fluid-sm p-fluid-sm">
                <span className="kyron-label w-8 shrink-0 text-fluid-2xs text-kyron-blue">{t.nivel}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-fluid-sm text-kyron-white">{t.nome}</p>
                  <p className="text-fluid-2xs text-kyron-silver/50">{t.aulas} aula(s) publicada(s)</p>
                </div>
                <span className="kyron-display shrink-0 text-fluid-base text-kyron-white">{t.conclusaoMedia}%</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="overflow-hidden rounded-kyron-md border border-[var(--kyron-hairline)] bg-kyron-graphite">
        <h2 className="kyron-label border-b border-[var(--kyron-hairline)] p-fluid-sm text-fluid-xs text-kyron-silver/70">
          Aulas com mais abandono
        </h2>
        {abandono.length === 0 ? (
          <p className="p-fluid-lg text-center text-fluid-sm text-kyron-silver/60">Sem dados suficientes ainda.</p>
        ) : (
          <ul className="divide-y divide-[var(--kyron-hairline)]">
            {abandono.map((a) => (
              <li key={a.id} className="flex flex-wrap items-center gap-fluid-sm p-fluid-sm">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-fluid-sm text-kyron-white">{a.titulo}</p>
                  <p className="text-fluid-2xs text-kyron-silver/50">{a.trilha} · {a.modulo}</p>
                </div>
                <span className="shrink-0 text-fluid-2xs text-kyron-silver/60">{a.concluidas}/{a.iniciadas} concluíram</span>
                <span className="kyron-display shrink-0 text-fluid-base text-[var(--kyron-amber,#d9902f)]">{a.abandono}%</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

const COR_SITUACAO: Record<LinhaAluno["situacao"], string> = {
  "em-dia": "text-emerald-400 border-emerald-400/30",
  atencao: "text-[var(--kyron-amber,#d9902f)] border-[var(--kyron-amber,#d9902f)]/30",
  inativo: "text-red-400 border-red-400/30",
  "nunca-comecou": "text-kyron-silver/70 border-[var(--kyron-hairline-strong)]",
};

function SeloSituacao({ s }: { s: LinhaAluno["situacao"] }) {
  return <span className={`inline-block whitespace-nowrap rounded-full border px-2 py-0.5 ${COR_SITUACAO[s]}`}>{ROTULO_SITUACAO[s]}</span>;
}

/** Planilha para o gestor (separador ;, abre direto no Excel em português). */
function montarCsv(alunos: LinhaAluno[]): string {
  const cab = ["Aluno", "E-mail", "Situação", "Progresso (%)", "Aulas concluídas", "Aulas publicadas", "XP", "Nível", "Sequência (dias)", "Certificados", "Último estudo"];
  const linhas = alunos.map((a) => [
    a.nome, a.email, ROTULO_SITUACAO[a.situacao], a.percentual, a.aulasConcluidas, a.aulasTotal,
    a.xp, a.nivel, a.sequencia, a.certificados, dataEstudo(a.ultimoEstudo),
  ].map(campoCsv).join(";"));
  return "\uFEFF" + [cab.map(campoCsv).join(";"), ...linhas].join("\r\n");
}
