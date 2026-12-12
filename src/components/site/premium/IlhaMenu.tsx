"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { KyronLogo } from "@/components/marca/KyronLogo";

import { abrirDemo } from "./demo-evento";

/**
 * A ilha de navegação do site: uma cápsula escura que flutua no topo e se
 * abre como a Dynamic Island do iPhone, virando o menu completo (páginas,
 * acesso aos sistemas e o convite para a demonstração). Ao rolar, ela encolhe
 * e mostra só a marca e as ações. Esc, clique fora ou um link fecham.
 */
const PAGINAS = [
  { label: "Sistemas", desc: "Os cinco módulos", href: "/sistemas", cor: "#30d158", icone: "grade" },
  { label: "Academy", desc: "Cursos e aula aberta", href: "/cursos", cor: "#ff9f0a", icone: "livro" },
  { label: "Método", desc: "Da dor ao sistema", href: "/metodo", cor: "#64d2ff", icone: "rota" },
  { label: "Por que a Kyron", desc: "Quem constrói", href: "/por-que-a-kyron", cor: "#bf5af2", icone: "estrela" },
  { label: "Planos", desc: "Por onde começar", href: "/planos", cor: "#7cff00", icone: "camadas" },
  { label: "Contato", desc: "Fale com a gente", href: "/contato", cor: "#ff6b5e", icone: "balao" },
] as const;

const ICONES: Record<string, React.ReactNode> = {
  grade: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
  livro: <><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" /><path d="M8 7h6" /></>,
  rota: <><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" /></>,
  estrela: <path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />,
  camadas: <><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></>,
  balao: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
};

function Icone({ nome }: { nome: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONES[nome]}
    </svg>
  );
}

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
    <button type="button" className="pz-ilha-btn" onClick={alternar} aria-label={claro ? "Mudar para tema escuro" : "Mudar para tema claro"}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {claro ? <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /> : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>}
      </svg>
    </button>
  );
}

export function IlhaMenu() {
  const [aberta, setAberta] = useState(false);
  const [rolou, setRolou] = useState(false);
  const caminho = usePathname();
  const ilha = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 120);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => setAberta(false), [caminho]);

  useEffect(() => {
    if (!aberta) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setAberta(false); botao.current?.focus(); }
    };
    document.addEventListener("keydown", aoTeclar);
    document.body.style.overflow = "hidden";
    ilha.current?.querySelector<HTMLAnchorElement>(".pz-ilha-pag")?.focus();
    return () => { document.removeEventListener("keydown", aoTeclar); document.body.style.overflow = ""; };
  }, [aberta]);

  const ativo = (href: string) => caminho === href || caminho.startsWith(`${href}/`);

  return (
    <>
      <div className={`pz-ilha-veu${aberta ? " on" : ""}`} onClick={() => setAberta(false)} aria-hidden="true" />
      <div ref={ilha} className={`pz-ilha${aberta ? " aberta" : ""}${rolou && !aberta ? " rolou" : ""}`}>
        <div className="pz-ilha-barra">
          <Link href="/" className="pz-ilha-marca" aria-label="Kyron Company, página inicial">
            <KyronLogo variante="palavra" tom="sobreEscuro" className="h-[18px] w-auto" />
          </Link>
          <nav className="pz-ilha-nav" aria-label="Principal">
            {PAGINAS.slice(0, 5).map((p) => (
              <Link key={p.href} href={p.href} aria-current={ativo(p.href) ? "page" : undefined}>{p.label}</Link>
            ))}
          </nav>
          <div className="pz-ilha-acoes">
            <BotaoTema />
            <button type="button" className="pz-ilha-cta" onClick={() => { setAberta(false); abrirDemo("Menu do topo"); }}>
              Demonstração
            </button>
            <button
              ref={botao}
              type="button"
              className="pz-ilha-btn pz-ilha-hamb"
              aria-expanded={aberta}
              aria-controls="pz-ilha-painel"
              aria-label={aberta ? "Fechar menu" : "Abrir menu"}
              onClick={() => setAberta((v) => !v)}
            >
              <span /><span />
            </button>
          </div>
        </div>

        <div id="pz-ilha-painel" className="pz-ilha-painel" inert={!aberta} aria-hidden={!aberta}>
          <div className="pz-ilha-paginas">
            {PAGINAS.map((p) => (
              <Link key={p.href} href={p.href} className="pz-ilha-pag" aria-current={ativo(p.href) ? "page" : undefined}>
                <i style={{ background: p.cor }}><Icone nome={p.icone} /></i>
                <span><b>{p.label}</b><small>{p.desc}</small></span>
              </Link>
            ))}
          </div>
          <div className="pz-ilha-lado">
            <div className="pz-ilha-destaque">
              <b>Veja o sistema com o cenário da sua empresa.</b>
              <p>Sem compromisso. Você sai com o diagnóstico de onde a sua venda vaza.</p>
              <button type="button" className="pz-btn pz-btn-primary" style={{ background: "#7cff00", color: "#112820", minHeight: 46 }} onClick={() => { setAberta(false); abrirDemo("Menu aberto"); }}>
                Solicitar demonstração
              </button>
            </div>
            <div className="pz-ilha-acesso">
              <a href="/cursos/aula-aberta">Aula aberta grátis <small>8 minutos, sem cadastro</small></a>
              <a href="/academy/login">Entrar na Academy <small>Trilhas e treinamentos</small></a>
              <a href="/erp/entrar">Entrar no ERP <small>Gestão e pedidos</small></a>
            </div>
          </div>
          <div className="pz-ilha-rodape">
            <span>Santa Cruz do Sul/RS, atendendo todo o Brasil</span>
            <a href="/politica-de-privacidade">Privacidade</a>
            <a href="https://adv.kyroncompany.com">Kyron para escritórios</a>
          </div>
        </div>
      </div>
      <div className="pz-espaco-ilha" aria-hidden="true" />
    </>
  );
}
