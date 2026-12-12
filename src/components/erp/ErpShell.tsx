"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import { acaoSairErp } from "@/lib/erp/actions";

import { ErpTemaToggle } from "./ErpTemaToggle";

type Item = { label: string; href: string; icone: string };
type Grupo = { label: string; icone: string; itens: Item[] };

/** Ícones de linha (stroke). Um por seção do ERP. */
const I: Record<string, ReactNode> = {
  // dashboard/notas/ordens/financeiro: mesmo traçado do lucide-react (já é
  // dependência do projeto) — desenhados como um conjunto, com peso óptico
  // consistente entre si. Os hand-drawn antigos (principalmente "notas" e
  // "ordens") tinham proporções diferentes e pareciam "de tamanhos diferentes"
  // mesmo com o mesmo tamanho de caixa (viewBox 24×24, prop `tamanho` igual).
  dashboard: <><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>,
  pdv: <path d="M13 2 3 14h7l-1 8 10-12h-7z" />,
  analytics: <><path d="M3 3v18h18" /><path d="M7 14l4-4 3 3 5-6" /></>,
  produtos: <><path d="M21 8l-9-5-9 5 9 5 9-5z" /><path d="M3 8v8l9 5 9-5V8" /></>,
  estoque: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>,
  inventario: <><path d="M9 11l3 3 5-5" /><rect x="4" y="3" width="16" height="18" rx="2" /></>,
  ordens: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />,
  notas: <><path d="M12 17V7" /><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" /><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" /></>,
  fornecedores: <><rect x="1" y="6" width="14" height="11" rx="1" /><path d="M15 9h4l3 3v5h-7z" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="19" r="2" /></>,
  clientes: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  financeiro: <><path d="M12 1v22" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
  notificacoes: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></>,
  colaboradores: <><circle cx="9" cy="8" r="3" /><path d="M3 21a6 6 0 0 1 12 0" /><path d="M16 3.5a3 3 0 0 1 0 5.8M18 21a5 5 0 0 0-3-4.6" /></>,
  integracoes: <><path d="M9 2v6M15 2v6" /><path d="M6 8h12v4a6 6 0 0 1-12 0z" /><path d="M12 18v4" /></>,
  aulas: <><path d="M2 7l10-4 10 4-10 4z" /><path d="M6 10v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /></>,
  configuracoes: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 15H3a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 4.6 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3.6V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1h.1a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.4 1z" /></>,
  auditoria: <><path d="M3 3v5h5" /><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" /><path d="M12 7v5l3 2" /></>,
};

/**
 * Cor do "azulejo" de cada seção, como os ícones do app Ajustes do iPhone:
 * o olho acha a seção pela cor antes de ler o nome.
 */
const COR: Record<string, string> = {
  dashboard: "#0a84ff", pdv: "#ff9f0a", analytics: "#5e5ce6", produtos: "#30b0c7", estoque: "#a2845e",
  inventario: "#34c759", ordens: "#8e8e93", notas: "#ff9500", fornecedores: "#64d2ff", clientes: "#ff375f",
  financeiro: "#30d158", notificacoes: "#ff453a", colaboradores: "#bf5af2", integracoes: "#5856d6",
  aulas: "#4fbf00", configuracoes: "#8e8e93", auditoria: "#636366",
};

function Azulejo({ nome, tamanho = 28 }: { nome: string; tamanho?: number }) {
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center text-white shadow-[inset_0_0_0_0.5px_rgba(255,255,255,.18)]"
      style={{ width: tamanho, height: tamanho, borderRadius: Math.round(tamanho * 0.27), background: COR[nome] ?? "#8e8e93" }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: tamanho * 0.58, height: tamanho * 0.58 }}>
        {I[nome] ?? I.dashboard}
      </svg>
    </span>
  );
}

function Icone({ nome, tamanho = 18 }: { nome: string; tamanho?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: tamanho, height: tamanho }} className="shrink-0">
      {I[nome] ?? I.dashboard}
    </svg>
  );
}

export function ErpShell({
  atalhos,
  grupos,
  usuario,
  children,
}: {
  atalhos: Item[];
  grupos: Grupo[];
  usuario: { nome: string; papel: string };
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);

  // Menu retrátil (só desktop — no mobile o menu já é um overlay que some
  // sozinho). Preferência lembrada por navegador, igual ao tema.
  const [colapsada, setColapsada] = useState(false);
  useEffect(() => {
    try {
      setColapsada(localStorage.getItem("erp-sidebar-colapsada") === "1");
    } catch {
      /* modo privado: só não persiste */
    }
  }, []);
  function definirColapsada(novo: boolean) {
    setColapsada(novo);
    try {
      localStorage.setItem("erp-sidebar-colapsada", novo ? "1" : "0");
    } catch {
      /* modo privado: só não persiste */
    }
  }

  const ehAtivo = (href: string) => (href === "/erp" ? pathname === "/erp" : pathname.startsWith(href));

  // Grupo que contém a rota atual começa aberto; os demais, fechados.
  const grupoAtivo = useMemo(
    () => grupos.find((g) => g.itens.some((i) => ehAtivo(i.href)))?.label ?? null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pathname, grupos],
  );
  const [abertos, setAbertos] = useState<Set<string>>(() => new Set(grupoAtivo ? [grupoAtivo] : []));
  const alternar = (label: string) => {
    // Clicar num grupo com o menu recolhido expande o menu junto — sem isso
    // não dá pra ver os subitens (a lista indentada só cabe com o menu aberto).
    if (colapsada) definirColapsada(false);
    setAbertos((prev) => {
      const n = new Set(prev);
      n.has(label) ? n.delete(label) : n.add(label);
      return n;
    });
  };

  const iniciais = usuario.nome.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="min-h-dvh lg:flex">
      {/* Topbar mobile */}
      <div className="sticky top-0 z-30 flex items-center gap-fluid-sm border-b border-[var(--kyron-hairline)] bg-kyron-graphite/75 px-fluid-md py-2.5 backdrop-blur-xl backdrop-saturate-150 lg:hidden">
        <button onClick={() => setMobile(true)} aria-label="Abrir menu" className="text-kyron-silver hover:text-kyron-white">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 12h18M3 6h18M3 18h18" /></svg>
        </button>
        <span className="kyron-display text-fluid-sm tracking-[0.2em] text-kyron-white">
          KYR<span className="text-kyron-blue">O</span>N · ERP
        </span>
      </div>

      {/* Backdrop mobile */}
      {mobile && <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setMobile(false)} />}

      {/* Sidebar */}
      <aside
        className={`erp-aside fixed top-0 z-50 flex h-dvh shrink-0 flex-col border-r border-[var(--kyron-hairline)] bg-kyron-graphite transition-transform duration-200 lg:sticky lg:translate-x-0 ${
          mobile ? "translate-x-0" : "-translate-x-full"
        } ${colapsada ? "erp-aside-colapsada" : ""}`}
      >
        {/* Botão de retrair/expandir — só desktop; no mobile o menu já fecha sozinho. */}
        <button
          type="button"
          onClick={() => definirColapsada(!colapsada)}
          aria-label={colapsada ? "Expandir menu" : "Recolher menu"}
          title={colapsada ? "Expandir menu" : "Recolher menu"}
          className="absolute top-16 -right-3 z-10 hidden h-6 w-6 place-items-center rounded-full border border-[var(--kyron-hairline)] bg-kyron-graphite text-kyron-silver/70 shadow-md transition-colors hover:text-kyron-white lg:grid"
        >
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" className={`transition-transform ${colapsada ? "rotate-180" : ""}`}>
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>

        <div className={`erp-aside-topo flex items-center gap-fluid-xs px-fluid-md py-fluid-md ${colapsada ? "lg:justify-center lg:px-0" : ""}`}>
          <Link href="/erp" className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-kyron-blue font-bold text-kyron-on-blue shadow-[0_6px_16px_-8px_var(--color-kyron-blue)]">K</Link>
          <span className="erp-label kyron-display text-fluid-sm tracking-[0.18em] text-kyron-white">
            KYR<span className="text-kyron-blue">O</span>N
          </span>
          <button onClick={() => setMobile(false)} aria-label="Fechar menu" className="ml-auto text-kyron-silver/60 hover:text-kyron-white lg:hidden">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>

        <nav className="kyron-scroll flex-1 space-y-fluid-sm overflow-y-auto px-fluid-xs pb-fluid-md">
          {/* Atalhos rápidos — módulos mais importantes */}
          {atalhos.length > 0 && (
            <div>
              <p className="erp-label px-fluid-sm pb-1.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-kyron-silver/60">Atalhos</p>
              <div className={`grid grid-cols-2 gap-fluid-2xs ${colapsada ? "lg:grid-cols-1" : ""}`}>
                {atalhos.map((a) => {
                  const ativo = ehAtivo(a.href);
                  return (
                    <Link
                      key={a.href}
                      href={a.href}
                      onClick={() => setMobile(false)}
                      title={colapsada ? a.label : undefined}
                      className={`group flex flex-col gap-1.5 rounded-[12px] border p-2 text-[13px] font-medium transition-colors ${
                        colapsada ? "lg:items-center" : ""
                      } ${
                        ativo
                          ? "border-[var(--kyron-blue-line)] bg-kyron-blue/12 text-kyron-white"
                          : "border-[var(--kyron-hairline)] text-kyron-silver hover:border-[var(--kyron-blue-line)] hover:bg-kyron-blue/10 hover:text-kyron-white"
                      }`}
                    >
                      {/* Mesmo tamanho (16) para os quatro — a inconsistência visual antiga vinha
                          do desenho de cada ícone, não desse valor; ver comentário acima do mapa `I`. */}
                      <Azulejo nome={a.icone} tamanho={26} />
                      <span className="erp-label whitespace-nowrap">{a.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Grupos principais (expansíveis) */}
          {grupos.map((g) => {
            const aberto = abertos.has(g.label);
            const contémAtivo = g.itens.some((i) => ehAtivo(i.href));
            return (
              <div key={g.label}>
                <button
                  type="button"
                  onClick={() => alternar(g.label)}
                  aria-expanded={aberto}
                  title={colapsada ? g.label : undefined}
                  className={`flex w-full items-center gap-2.5 rounded-[10px] px-2 py-1.5 text-[15px] transition-colors hover:bg-white/[0.05] ${
                    colapsada ? "lg:justify-center" : ""
                  } ${contémAtivo ? "font-semibold text-kyron-white" : "text-kyron-white/85 hover:text-kyron-white"}`}
                >
                  <Azulejo nome={g.icone} tamanho={28} />
                  <span className="erp-label whitespace-nowrap">{g.label}</span>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" className={`erp-label ml-auto shrink-0 transition-transform ${aberto ? "rotate-90" : ""}`}>
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
                {aberto && (
                  // erp-subitens: escondido via CSS quando o menu está recolhido no
                  // desktop (classe .erp-aside-colapsada, só dentro do media query lg:) —
                  // não uma condição em JS, pra não também sumir no overlay do mobile
                  // (onde "colapsada" pode estar true por uma escolha salva do desktop).
                  <div className="erp-subitens mt-0.5 ml-[22px] space-y-0.5 border-l border-[var(--kyron-hairline)] pl-2">
                    {g.itens.map((item) => {
                      const ativo = ehAtivo(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobile(false)}
                          className={`flex items-center gap-2.5 rounded-[9px] px-2 py-1.5 text-[14px] transition-colors ${
                            ativo
                              ? "bg-kyron-blue/12 text-kyron-white"
                              : "text-kyron-silver hover:bg-white/[0.04] hover:text-kyron-white"
                          }`}
                        >
                          <span className={`shrink-0 ${ativo ? "text-kyron-blue" : "text-kyron-silver/70"}`}><Icone nome={item.icone} tamanho={16} /></span>
                          <span className="whitespace-nowrap">{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div
          className={`flex items-center gap-fluid-xs border-t border-[var(--kyron-hairline)] px-fluid-md py-fluid-sm ${
            colapsada ? "lg:flex-col lg:gap-fluid-2xs" : ""
          }`}
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-kyron-blue text-[13px] font-bold text-kyron-on-blue">{iniciais}</span>
          <div className="erp-label min-w-0">
            <p className="truncate text-[14px] font-semibold text-kyron-white">{usuario.nome}</p>
            <p className="text-[12px] text-kyron-silver/70">{usuario.papel}</p>
          </div>
          <div className={`ml-auto flex shrink-0 items-center gap-fluid-xs ${colapsada ? "lg:ml-0" : ""}`}>
            <ErpTemaToggle />
            <form action={acaoSairErp} className="shrink-0">
              <button type="submit" title="Sair" className="shrink-0 text-kyron-silver/70 hover:text-kyron-white">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" className="shrink-0"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5M21 12H9" /></svg>
              </button>
            </form>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-fluid-lg py-fluid-lg">{children}</main>
    </div>
  );
}
