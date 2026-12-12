"use client";

import { BookOpen, LayoutGrid, Layers, MessageCircle, Route, Star } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { KyronLogo } from "@/components/marca/KyronLogo";

import { abrirDemo } from "./demo-evento";

/**
 * Barra do topo no padrão do app.kyroncompany.com: fina, de vidro, com a
 * linha verde sob a página atual. O botão de menu abre um painel inteiro
 * alinhado ao mesmo grid do site (células ligadas por uma linha só).
 */
const PAGINAS = [
  { label: "Sistemas", desc: "Os cinco módulos e as telas", href: "/sistemas", cor: "#30d158", Icone: LayoutGrid },
  { label: "Academy", desc: "Cursos e a aula aberta grátis", href: "/cursos", cor: "#ff9f0a", Icone: BookOpen },
  { label: "Método", desc: "Do diagnóstico à equipe vendendo", href: "/metodo", cor: "#0a84ff", Icone: Route },
  { label: "Por que a Kyron", desc: "Quem desenha e quem constrói", href: "/por-que-a-kyron", cor: "#bf5af2", Icone: Star },
  { label: "Planos", desc: "Por onde começar", href: "/planos", cor: "#32ade6", Icone: Layers },
  { label: "Contato", desc: "WhatsApp, e-mail e demonstração", href: "/contato", cor: "#ff375f", Icone: MessageCircle },
] as const;

function BotaoTema() {
  const [claro, setClaro] = useState(false);
  useEffect(() => setClaro(document.documentElement.getAttribute("data-tema") === "claro"), []);
  function alternar() {
    const novo = claro ? "escuro" : "claro";
    document.documentElement.setAttribute("data-tema", novo);
    try { localStorage.setItem("kyron-tema", novo); } catch { /* modo privado */ }
    setClaro(!claro);
  }
  return (
    <button type="button" className="pz-icone-btn" onClick={alternar} aria-label={claro ? "Mudar para tema escuro" : "Mudar para tema claro"}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {claro ? <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /> : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>}
      </svg>
    </button>
  );
}

export function BarraTopo() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const caminho = usePathname();
  const botao = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const f = () => setRolou(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setAberto(false), [caminho]);
  useEffect(() => {
    if (!aberto) return;
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") { setAberto(false); botao.current?.focus(); } };
    document.addEventListener("keydown", tecla);
    menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => document.removeEventListener("keydown", tecla);
  }, [aberto]);

  const ativo = (href: string) => caminho === href || caminho.startsWith(`${href}/`);

  return (
    <>
      <header className={`pz-topo${rolou ? " rolou" : ""}`}>
        <div className="pz-wrap pz-topo-linha">
          <Link href="/" className="pz-topo-marca" aria-label="Kyron Company, página inicial">
            <KyronLogo variante="palavra" className="h-[17px] w-auto" />
          </Link>
          <nav className="pz-topo-nav" aria-label="Principal">
            {PAGINAS.slice(0, 5).map((p) => (
              <Link key={p.href} href={p.href} aria-current={ativo(p.href) ? "page" : undefined}>{p.label}</Link>
            ))}
          </nav>
          <div className="pz-topo-acoes">
            <BotaoTema />
            <button type="button" className="pz-btn pz-btn-primary pz-btn-sm pz-topo-cta" onClick={() => { setAberto(false); abrirDemo("Barra do topo"); }}>
              Demonstração
            </button>
            <button
              ref={botao} type="button" className="pz-icone-btn pz-hamb"
              aria-expanded={aberto} aria-controls="pz-menu" aria-label={aberto ? "Fechar menu" : "Abrir menu"}
              onClick={() => setAberto((v) => !v)}
            >
              <span /><span />
            </button>
          </div>
        </div>

        <div id="pz-menu" ref={menu} className={`pz-menu${aberto ? " aberto" : ""}`} inert={!aberto} aria-hidden={!aberto}>
          <div className="pz-wrap pz-menu-corpo">
            <div className="pz-painel pz-c12">
              {PAGINAS.map((p) => (
                <Link key={p.href} href={p.href} className="pz-celula pz-luz pz-menu-item pz-s4" aria-current={ativo(p.href) ? "page" : undefined}>
                  <span className="pz-ico" style={{ background: p.cor }}><p.Icone size={18} strokeWidth={2} aria-hidden="true" /></span>
                  <span><b>{p.label}</b><small>{p.desc}</small></span>
                </Link>
              ))}
              <div className="pz-celula pz-menu-cta pz-s6">
                <b>Veja o sistema com o cenário da sua empresa.</b>
                <p>Sem compromisso. Você sai com o diagnóstico de onde a sua venda vaza.</p>
                <div><button type="button" className="pz-btn pz-btn-primary pz-btn-sm" onClick={() => { setAberto(false); abrirDemo("Menu aberto"); }}>Solicitar demonstração</button></div>
              </div>
              <a href="/cursos/aula-aberta" className="pz-celula pz-luz pz-menu-acesso pz-s6"><span><b>Aula aberta grátis</b><small style={{ display: "block", marginTop: 3 }}>8 minutos, sem cadastro</small></span><span className="pz-link">Começar</span></a>
              <a href="/academy/login" className="pz-celula pz-luz pz-menu-acesso pz-s6"><span><b>Entrar na Academy</b><small style={{ display: "block", marginTop: 3 }}>Trilhas e treinamentos</small></span><span className="pz-link">Entrar</span></a>
              <a href="/erp/entrar" className="pz-celula pz-luz pz-menu-acesso pz-s6"><span><b>Entrar no ERP</b><small style={{ display: "block", marginTop: 3 }}>Gestão e pedidos</small></span><span className="pz-link">Entrar</span></a>
            </div>
            <div className="pz-menu-base">
              <span>Santa Cruz do Sul/RS, atendendo todo o Brasil</span>
              <span style={{ display: "flex", gap: 18 }}>
                <a href="/politica-de-privacidade">Privacidade</a>
                <a href="https://adv.kyroncompany.com">Kyron para escritórios</a>
              </span>
            </div>
          </div>
        </div>
      </header>
      <div className={`pz-menu-veu${aberto ? " on" : ""}`} onClick={() => setAberto(false)} aria-hidden="true" />
    </>
  );
}
