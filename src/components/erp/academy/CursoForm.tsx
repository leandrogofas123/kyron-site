"use client";

import { useActionState } from "react";

import { acaoSalvarCurso } from "@/lib/academy/cursos-acoes";

const campo =
  "w-full rounded-kyron-sm border border-[var(--kyron-hairline)] bg-kyron-black px-fluid-sm py-fluid-xs text-fluid-sm text-kyron-white focus:border-[var(--kyron-blue-line)] focus:outline-none";
const rotulo = "kyron-label mb-fluid-2xs block text-fluid-2xs text-kyron-silver/60";
const ajuda = "mt-1 text-fluid-2xs text-kyron-silver/45";

export type CursoEditavel = {
  id: number; titulo: string; subtitulo: string | null; categoria: string; descricao: string | null;
  paraQuem: string | null; aprendizados: string | null; ementa: string | null; cargaHoraria: string | null;
  formato: string | null; precoCentavos: number | null; precoDeCentavos: number | null; parcelamento: string | null;
  checkoutUrl: string | null; garantiaDias: number; emBreve: boolean; destaque: boolean; ordem: number; trilhaId: number | null;
};

const CATEGORIAS = ["Vendas", "Inteligência artificial", "Gestão e liderança", "Atendimento", "Marketing"];
const reais = (c: number | null) => (c === null ? "" : (c / 100).toFixed(2).replace(".", ","));

export function CursoForm({ curso, trilhas }: { curso?: CursoEditavel | null; trilhas: { id: number; nome: string; status: string }[] }) {
  const [estado, formAction, pendente] = useActionState(acaoSalvarCurso, null);

  return (
    <form action={formAction} className="space-y-fluid-md">
      {curso && <input type="hidden" name="id" value={curso.id} />}

      <fieldset className="space-y-fluid-xs rounded-kyron-md border border-[var(--kyron-hairline)] bg-kyron-graphite p-fluid-sm">
        <legend className="kyron-label px-1 text-fluid-2xs text-kyron-silver/70">Vitrine</legend>
        <div className="grid grid-cols-1 gap-fluid-xs sm:grid-cols-[2fr_1fr]">
          <div>
            <label className={rotulo} htmlFor="titulo">Nome do curso *</label>
            <input id="titulo" name="titulo" required defaultValue={curso?.titulo} placeholder="Ex.: Vendedor de Loja que Converte" className={campo} />
          </div>
          <div>
            <label className={rotulo} htmlFor="categoria">Categoria</label>
            <input id="categoria" name="categoria" list="categorias-curso" defaultValue={curso?.categoria ?? "Vendas"} className={campo} />
            <datalist id="categorias-curso">{CATEGORIAS.map((c) => <option key={c} value={c} />)}</datalist>
          </div>
        </div>
        <div>
          <label className={rotulo} htmlFor="subtitulo">Promessa (uma frase, o resultado para o aluno)</label>
          <input id="subtitulo" name="subtitulo" defaultValue={curso?.subtitulo ?? ""} placeholder="Ex.: Atenda, contorne objeções e feche mais vendas no balcão em 4 semanas." className={campo} />
        </div>
        <div>
          <label className={rotulo} htmlFor="descricao">Descrição</label>
          <textarea id="descricao" name="descricao" rows={4} defaultValue={curso?.descricao ?? ""} className={campo} />
        </div>
        <div className="grid grid-cols-1 gap-fluid-xs sm:grid-cols-2">
          <div>
            <label className={rotulo} htmlFor="paraQuem">Para quem é (um perfil por linha)</label>
            <textarea id="paraQuem" name="paraQuem" rows={4} defaultValue={curso?.paraQuem ?? ""} className={campo} />
          </div>
          <div>
            <label className={rotulo} htmlFor="aprendizados">O que vai conseguir fazer (um resultado por linha)</label>
            <textarea id="aprendizados" name="aprendizados" rows={4} defaultValue={curso?.aprendizados ?? ""} className={campo} />
          </div>
        </div>
        <div>
          <label className={rotulo} htmlFor="ementa">Módulos (um por linha: Nome do módulo | o que cobre)</label>
          <textarea id="ementa" name="ementa" rows={5} defaultValue={curso?.ementa ?? ""} className={campo} />
          <p className={ajuda}>Se o curso estiver ligado a uma trilha, a página de venda mostra os módulos e aulas da trilha no lugar desta lista.</p>
        </div>
        <div className="grid grid-cols-1 gap-fluid-xs sm:grid-cols-3">
          <div>
            <label className={rotulo} htmlFor="cargaHoraria">Carga horária</label>
            <input id="cargaHoraria" name="cargaHoraria" defaultValue={curso?.cargaHoraria ?? ""} placeholder="Ex.: 6 horas" className={campo} />
          </div>
          <div>
            <label className={rotulo} htmlFor="formato">Formato</label>
            <input id="formato" name="formato" defaultValue={curso?.formato ?? "Online, no seu ritmo"} className={campo} />
          </div>
          <div>
            <label className={rotulo} htmlFor="trilhaId">Conteúdo na Academy (trilha)</label>
            <select id="trilhaId" name="trilhaId" defaultValue={curso?.trilhaId ?? ""} className={campo}>
              <option value="">Nenhuma</option>
              {trilhas.map((t) => <option key={t.id} value={t.id}>{t.nome}{t.status !== "PUBLICADO" ? " (rascunho)" : ""}</option>)}
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-fluid-xs rounded-kyron-md border border-[var(--kyron-hairline)] bg-kyron-graphite p-fluid-sm">
        <legend className="kyron-label px-1 text-fluid-2xs text-kyron-silver/70">Venda e pagamento</legend>
        <div className="grid grid-cols-1 gap-fluid-xs sm:grid-cols-3">
          <div>
            <label className={rotulo} htmlFor="preco">Preço (R$)</label>
            <input id="preco" name="preco" inputMode="decimal" defaultValue={reais(curso?.precoCentavos ?? null)} placeholder="197,00" className={campo} />
          </div>
          <div>
            <label className={rotulo} htmlFor="precoDe">Preço “de” riscado (opcional)</label>
            <input id="precoDe" name="precoDe" inputMode="decimal" defaultValue={reais(curso?.precoDeCentavos ?? null)} className={campo} />
          </div>
          <div>
            <label className={rotulo} htmlFor="parcelamento">Parcelamento (texto)</label>
            <input id="parcelamento" name="parcelamento" defaultValue={curso?.parcelamento ?? ""} placeholder="ou 12x de R$ 19,70" className={campo} />
          </div>
        </div>
        <div>
          <label className={rotulo} htmlFor="checkoutUrl">Link de pagamento (checkout)</label>
          <input id="checkoutUrl" name="checkoutUrl" type="url" defaultValue={curso?.checkoutUrl ?? ""} placeholder="https://pay.kiwify.com.br/…" className={campo} />
          <p className={ajuda}>Cole o link do checkout do produto na Kiwify, Hotmart, Mercado Pago ou outra plataforma. O pagamento acontece lá; o site só leva o comprador até ele.</p>
        </div>
        <div className="grid grid-cols-1 gap-fluid-xs sm:grid-cols-3">
          <div>
            <label className={rotulo} htmlFor="garantiaDias">Garantia (dias)</label>
            <input id="garantiaDias" name="garantiaDias" type="number" min={7} max={365} defaultValue={curso?.garantiaDias ?? 7} className={campo} />
            <p className={ajuda}>Mínimo de 7 dias (direito de arrependimento).</p>
          </div>
          <div>
            <label className={rotulo} htmlFor="ordem">Ordem na vitrine</label>
            <input id="ordem" name="ordem" type="number" defaultValue={curso?.ordem ?? 0} className={campo} />
          </div>
          <div className="flex flex-col justify-center gap-fluid-2xs pt-fluid-xs">
            <label className="flex items-center gap-2 text-fluid-2xs text-kyron-silver">
              <input type="checkbox" name="emBreve" defaultChecked={curso?.emBreve ?? false} /> Em breve (sem botão de compra)
            </label>
            <label className="flex items-center gap-2 text-fluid-2xs text-kyron-silver">
              <input type="checkbox" name="destaque" defaultChecked={curso?.destaque ?? false} /> Destaque na vitrine
            </label>
          </div>
        </div>
      </fieldset>

      {estado?.erro && <p role="alert" className="text-fluid-2xs text-[var(--kyron-amber,#d9902f)]">{estado.erro}</p>}
      {estado?.ok && <p role="status" className="text-fluid-2xs text-emerald-400">Curso salvo.</p>}

      <button type="submit" disabled={pendente}
        className="kyron-label rounded-kyron-sm bg-kyron-blue px-fluid-md py-fluid-xs text-fluid-2xs text-kyron-on-blue disabled:opacity-50">
        {pendente ? "Salvando…" : curso ? "Salvar alterações" : "Criar curso (rascunho)"}
      </button>
    </form>
  );
}
