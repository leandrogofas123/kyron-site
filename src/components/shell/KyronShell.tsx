"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, EyeOff, Globe, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Plus, Search, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import "./kyron-shell.css";

/**
 * Casca dos sistemas da Kyron (ERP e Academy) no mesmo padrão do
 * app.kyroncompany.com (Kyron Business Intelligence):
 * - lateral Deep Forest de 260px com grupos por categoria (título maior que
 *   recolhe o grupo), itens com ícone de linha, área com submenu, e no pé
 *   "Recolher" (só ícones, 72px) e "Ocultar" (Ctrl ou ⌘ + \);
 * - barra de cima fixa com vidro: caminho "Grupo / Tela", busca, ação rápida,
 *   tema e o menu da conta no avatar;
 * - no celular, a lateral vira gaveta.
 * O que foi aberto, fechado ou recolhido fica salvo neste navegador.
 */

export type ShellItem = {
  label: string;
  href: string;
  icone: ReactNode;
  badge?: number;
  /** Outras rotas que também marcam este item (ex.: /academy/aula marca Trilhas). */
  ativoEm?: string[];
  filhos?: ShellItem[];
};
export type ShellGrupo = { label: string; itens: ShellItem[] };
export type ShellAcao = { label: string; href: string };
type Modo = "full" | "compact" | "hidden";

const casa = (path: string, href: string) => path === href || path.startsWith(href + "/");

/** O item mais específico que casa com a rota (o "/erp" do início só vale exato). */
function itemAtivo(path: string, raiz: string, todos: ShellItem[]) {
  let melhor: ShellItem | null = null;
  let tam = -1;
  for (const i of todos) {
    const alvos = [i.href, ...(i.ativoEm ?? [])];
    for (const a of alvos) {
      const ok = a === raiz ? path === raiz : casa(path, a);
      if (ok && a.length > tam) { melhor = i; tam = a.length; }
    }
  }
  return melhor;
}

function Badge({ n, flutuando }: { n: number; flutuando?: boolean }) {
  return <span className={`ks-badge${flutuando ? " flutua" : ""}`} aria-label={`${n} pendente${n > 1 ? "s" : ""}`}>{n > 99 ? "99+" : n}</span>;
}

function useLembrar<T>(chave: string, inicial: T) {
  const [valor, setValor] = useState<T>(inicial);
  useEffect(() => {
    try { const s = localStorage.getItem(chave); if (s) setValor(JSON.parse(s)); } catch { /* sem localStorage */ }
  }, [chave]);
  const definir = useCallback((v: T) => {
    setValor(v);
    try { localStorage.setItem(chave, JSON.stringify(v)); } catch { /* modo privado */ }
  }, [chave]);
  return [valor, definir] as const;
}

function Fora({ aberto, fechar, children }: { aberto: boolean; fechar: () => void; children: (ref: React.RefObject<HTMLDivElement | null>) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!aberto) return;
    const clique = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && fechar();
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && fechar();
    document.addEventListener("mousedown", clique);
    document.addEventListener("keydown", tecla);
    return () => { document.removeEventListener("mousedown", clique); document.removeEventListener("keydown", tecla); };
  }, [aberto, fechar]);
  return <>{children(ref)}</>;
}

function AcaoRapida({ acoes }: { acoes: ShellAcao[] }) {
  const [aberto, setAberto] = useState(false);
  const fechar = useCallback(() => setAberto(false), []);
  if (!acoes.length) return null;
  return (
    <Fora aberto={aberto} fechar={fechar}>
      {(ref) => (
        <div ref={ref} className="ks-pop-raiz">
          <button type="button" className="ks-btn-primary" aria-haspopup="menu" aria-expanded={aberto} onClick={() => setAberto((a) => !a)}>
            <Plus size={16} aria-hidden="true" /> <span className="ks-some-pequeno">Ação</span> <ChevronDown size={14} aria-hidden="true" style={{ opacity: .8 }} />
          </button>
          {aberto && (
            <div role="menu" className="ks-pop ks-pop-acoes">
              {acoes.map((a) => (
                <Link key={a.href + a.label} role="menuitem" href={a.href} onClick={fechar} className="ks-pop-item">{a.label}</Link>
              ))}
            </div>
          )}
        </div>
      )}
    </Fora>
  );
}

function MenuConta({ usuario, links, acaoSair }: {
  usuario: { nome: string; email?: string; papel: string };
  links: { label: string; href: string; icone: ReactNode }[];
  acaoSair: (formData: FormData) => void | Promise<void>;
}) {
  const [aberto, setAberto] = useState(false);
  const fechar = useCallback(() => setAberto(false), []);
  const iniciais = usuario.nome.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
  return (
    <Fora aberto={aberto} fechar={fechar}>
      {(ref) => (
        <div ref={ref} className="ks-pop-raiz">
          <button type="button" className="ks-avatar" aria-haspopup="menu" aria-expanded={aberto} aria-label={`Conta de ${usuario.nome}`} onClick={() => setAberto((a) => !a)}>
            {iniciais}
          </button>
          {aberto && (
            <div role="menu" className="ks-pop ks-pop-conta">
              <div className="ks-conta-topo">
                <b>{usuario.nome}</b>
                {usuario.email && <small>{usuario.email}</small>}
                <span className="ks-papel">{usuario.papel}</span>
              </div>
              {links.map((l) => (
                <Link key={l.href} role="menuitem" href={l.href} onClick={fechar} className="ks-pop-item">{l.icone}{l.label}</Link>
              ))}
              <Link role="menuitem" href="/" prefetch={false} onClick={fechar} className="ks-pop-item"><Globe size={16} aria-hidden="true" />Ver site</Link>
              <form action={acaoSair}>
                <button role="menuitem" type="submit" className="ks-pop-item perigo"><LogOut size={16} aria-hidden="true" />Sair</button>
              </form>
            </div>
          )}
        </div>
      )}
    </Fora>
  );
}

function Lateral({ raiz, inicio, grupos, conta, compacta, abertos, setAbertos, fechados, setFechados, aoNavegar }: {
  raiz: string; inicio: ShellItem; grupos: ShellGrupo[]; conta?: ShellItem; compacta: boolean;
  abertos: string[]; setAbertos: (v: string[]) => void; fechados: string[]; setFechados: (v: string[]) => void;
  aoNavegar?: () => void;
}) {
  const path = usePathname();
  const todos = useMemo(() => {
    const lista: ShellItem[] = [inicio, ...(conta ? [conta] : [])];
    for (const g of grupos) for (const i of g.itens) { lista.push(i); for (const f of i.filhos ?? []) lista.push(f); }
    return lista;
  }, [inicio, conta, grupos]);
  const ativo = itemAtivo(path, raiz, todos);
  const alternar = (lista: string[], k: string) => (lista.includes(k) ? lista.filter((x) => x !== k) : [...lista, k]);

  const linha = (item: ShellItem, sub?: boolean) => {
    const on = ativo === item;
    return (
      <Link key={item.href} href={item.href} onClick={aoNavegar} aria-current={on ? "page" : undefined} title={compacta ? item.label : undefined}
        className={`${sub ? "ks-sub" : "ks-row"}${on ? " on" : ""}${compacta && !sub ? " compacta" : ""}`}>
        <span className="ks-ico" aria-hidden="true">{item.icone}</span>
        {!compacta && <span className="ks-txt">{item.label}</span>}
        {!!item.badge && <Badge n={item.badge} flutuando={compacta} />}
      </Link>
    );
  };

  return (
    <nav aria-label="Navegação principal" className="ks-nav">
      {linha(inicio)}
      {grupos.map((g) => {
        const fechado = !compacta && fechados.includes(g.label);
        return (
          <div key={g.label} className="ks-grupo">
            {!compacta && (
              <button type="button" className="ks-grupo-titulo" aria-expanded={!fechado} onClick={() => setFechados(alternar(fechados, g.label))}>
                <span>{g.label}</span>
                <ChevronDown size={16} aria-hidden="true" className={fechado ? "gira" : ""} />
              </button>
            )}
            {!fechado && g.itens.map((item) => {
              if (compacta || !item.filhos?.length) return linha(item);
              const dentro = item.filhos.includes(ativo as ShellItem) || ativo === item;
              const aberto = abertos.includes(item.href) || dentro;
              return (
                <div key={item.href}>
                  <div className="ks-area">
                    {linha(item)}
                    <button type="button" className="ks-seta" aria-expanded={aberto} aria-label={aberto ? `Fechar ${item.label}` : `Abrir ${item.label}`}
                      onClick={() => setAbertos(alternar(abertos, item.href))}>
                      <ChevronRight size={16} aria-hidden="true" className={aberto ? "gira90" : ""} />
                    </button>
                  </div>
                  {aberto && <div className="ks-subs">{item.filhos.map((f) => linha(f, true))}</div>}
                </div>
              );
            })}
          </div>
        );
      })}
      {conta && <div className="ks-nav-pe">{linha(conta)}</div>}
    </nav>
  );
}

export function KyronShell({
  chave, raiz, marca, marcaCompacta, inicio, grupos, conta, rotuloSistema,
  busca, acoes = [], extras, usuario, linksConta = [], acaoSair, rodapeCelular, className, children,
}: {
  className?: string;
  /** Prefixo das preferências salvas (ex.: "erp", "academy"). */
  chave: string;
  raiz: string;
  marca: ReactNode;
  marcaCompacta: ReactNode;
  inicio: ShellItem;
  grupos: ShellGrupo[];
  conta?: ShellItem;
  rotuloSistema: string;
  busca?: ReactNode;
  acoes?: ShellAcao[];
  extras?: ReactNode;
  usuario: { nome: string; email?: string; papel: string };
  linksConta?: { label: string; href: string; icone: ReactNode }[];
  acaoSair: (formData: FormData) => void | Promise<void>;
  /** Barra de abas do celular (Academy). */
  rodapeCelular?: ReactNode;
  children: ReactNode;
}) {
  const path = usePathname();
  const [modo, setModo] = useLembrar<Modo>(`${chave}-menu-modo`, "full");
  const [abertos, setAbertos] = useLembrar<string[]>(`${chave}-menu-abertos`, []);
  const [fechados, setFechados] = useLembrar<string[]>(`${chave}-menu-fechados`, []);
  const [gaveta, setGaveta] = useState(false);
  const fecharGaveta = useCallback(() => setGaveta(false), []);
  const compacta = modo === "compact";

  useEffect(() => { setGaveta(false); }, [path]);
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGaveta(false);
      if (e.key !== "\\" || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      if (window.matchMedia("(min-width: 1024px)").matches) setModo(modo === "hidden" ? "full" : "hidden");
      else setGaveta((g) => !g);
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [modo, setModo]);

  // Caminho "Grupo / Tela" (ou "Área / Subtela") para a barra de cima.
  const caminho = useMemo(() => {
    const todos: { item: ShellItem; trilha: string[] }[] = [{ item: inicio, trilha: ["Início"] }];
    if (conta) todos.push({ item: conta, trilha: [conta.label] });
    for (const g of grupos) for (const i of g.itens) {
      todos.push({ item: i, trilha: [g.label, i.label] });
      for (const f of i.filhos ?? []) todos.push({ item: f, trilha: [i.label, f.label] });
    }
    const ativo = itemAtivo(path, raiz, todos.map((t) => t.item));
    return todos.find((t) => t.item === ativo)?.trilha ?? [rotuloSistema];
  }, [path, raiz, inicio, conta, grupos, rotuloSistema]);

  const props = { raiz, inicio, grupos, conta, abertos, setAbertos, fechados, setFechados };

  return (
    <div className={`ks-app${className ? ` ${className}` : ""}`}>
      <aside className={`ks-lateral modo-${modo}`} aria-label="Menu">
        <div className={`ks-marca${compacta ? " compacta" : ""}`}>{compacta ? marcaCompacta : marca}</div>
        <Lateral {...props} compacta={compacta} />
        <div className={`ks-pe${compacta ? " compacta" : ""}`}>
          <button type="button" className="ks-pe-btn cresce" onClick={() => setModo(compacta ? "full" : "compact")}
            aria-label={compacta ? "Expandir menu" : "Recolher menu"} title={compacta ? "Expandir menu" : "Recolher para ícones"}>
            {compacta ? <PanelLeftOpen size={16} aria-hidden="true" /> : <><PanelLeftClose size={16} aria-hidden="true" /> Recolher</>}
          </button>
          <button type="button" className="ks-pe-btn" onClick={() => setModo("hidden")} aria-label="Ocultar menu" title="Ocultar menu (Ctrl ou ⌘ + \)">
            <EyeOff size={16} aria-hidden="true" />
          </button>
        </div>
      </aside>

      <div className={`ks-veu${gaveta ? " on" : ""}`} onClick={fecharGaveta} aria-hidden="true" />
      <aside className={`ks-gaveta${gaveta ? " on" : ""}`} aria-hidden={!gaveta} aria-label="Menu">
        <div className="ks-gaveta-topo">
          <span />
          <div className="ks-marca">{marca}</div>
          <button type="button" className="ks-pe-btn quadrado" onClick={fecharGaveta} aria-label="Fechar menu"><X size={16} aria-hidden="true" /></button>
        </div>
        <Lateral {...props} compacta={false} aoNavegar={fecharGaveta} />
      </aside>

      <div className="ks-corpo">
        <div className="ks-topo">
          <button type="button" className="ks-icone-btn ks-so-celular" onClick={() => setGaveta(true)} aria-label="Abrir menu"><Menu size={20} aria-hidden="true" /></button>
          {modo === "hidden" && (
            <button type="button" className="ks-icone-btn ks-so-desktop" onClick={() => setModo("full")} aria-label="Mostrar menu" title="Mostrar menu (Ctrl ou ⌘ + \)">
              <PanelLeftOpen size={20} aria-hidden="true" />
            </button>
          )}
          <nav aria-label="Você está em" className="ks-caminho">{caminho.join("  /  ")}</nav>
          <div className="ks-topo-acoes">
            {busca}
            {extras}
            <AcaoRapida acoes={acoes} />
            <MenuConta usuario={usuario} links={linksConta} acaoSair={acaoSair} />
          </div>
        </div>
        <main className="ks-conteudo" id="conteudo">{children}</main>
        {rodapeCelular}
      </div>
    </div>
  );
}

/** Campo de busca no formato do app (pílula com lupa). Envia GET para `action`. */
export function BuscaPilula({ action, placeholder }: { action: string; placeholder: string }) {
  return (
    <form action={action} role="search" className="ks-busca">
      <Search size={16} aria-hidden="true" />
      <input name="q" aria-label="Busca" placeholder={placeholder} />
    </form>
  );
}
