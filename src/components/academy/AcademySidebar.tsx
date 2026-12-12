"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Headphones, LogOut } from "lucide-react";

import { acaoLogout } from "@/lib/auth/actions";
import { ABAS, ITENS_APRENDER, ITENS_CONTEUDO, iniciais, linkAjuda, type Item } from "./nav-academy";

/**
 * Navegação da Kyron Academy no padrão iOS:
 * - computador e iPad deitado: barra lateral do iPadOS, com ícones em
 *   quadradinhos coloridos como o app Ajustes;
 * - iPhone e iPad em pé: barra de abas flutuante com vidro (5 abas).
 * Cada item leva a uma página real.
 */

function useAtivo() {
  const pathname = usePathname();
  return (href: string) => {
    if (href === "/academy") return pathname === "/academy";
    if (href === "/academy/trilhas") return pathname.startsWith("/academy/trilhas") || pathname.startsWith("/academy/aula");
    if (href === "/academy/mais") return ITENS_CONTEUDO.some((i) => pathname.startsWith(i.href)) || pathname.startsWith("/academy/mais");
    return pathname.startsWith(href);
  };
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/academy" className={compact ? "ax-navbar-brand" : "ax-brand"} aria-label="Kyron Academy, início">
      <span className="ax-brand-mark" aria-hidden="true">K</span>
      {compact ? <span>Academy</span> : <span><b>Kyron Academy</b><small>Aprenda. Pratique. Evolua.</small></span>}
    </Link>
  );
}

export function AcademySidebar({
  nome, ehMaster, novidadesCount,
}: { nome: string; ehMaster: boolean; novidadesCount: number }) {
  const ativo = useAtivo();
  const sair = acaoLogout.bind(null, "/academy/login");

  const linha = ({ href, label, Icone, cor }: Item) => (
    <Link key={href} href={href} className="ax-side-item" aria-current={ativo(href) ? "page" : undefined}>
      <span className={`ax-tile ${cor}`} aria-hidden="true"><Icone size={17} strokeWidth={2.2} /></span>
      <span>{label}</span>
      {href === "/academy/novidades" && novidadesCount > 0 && <em className="ax-count">{novidadesCount}</em>}
    </Link>
  );

  return (
    <aside className="ax-sidebar" aria-label="Navegação da Academy">
      <Logo />
      <nav className="ax-side-list">{ITENS_APRENDER.map(linha)}</nav>
      <p className="ax-side-title">Conteúdo</p>
      <nav className="ax-side-list" aria-label="Conteúdo">{ITENS_CONTEUDO.map(linha)}</nav>
      <div className="ax-side-foot">
        <nav className="ax-side-list" aria-label="Ajuda">
          {ehMaster && (
            <Link href="/erp" className="ax-side-item">
              <span className="ax-tile gray" aria-hidden="true"><Building2 size={17} strokeWidth={2.2} /></span><span>Ir para o ERP</span>
            </Link>
          )}
          <a className="ax-side-item" href={linkAjuda()} target="_blank" rel="noopener noreferrer">
            <span className="ax-tile green" aria-hidden="true"><Headphones size={17} strokeWidth={2.2} /></span><span>Falar com a Kyron</span>
          </a>
        </nav>
        <div className="ax-user">
          <span className="ax-avatar" aria-hidden="true">{iniciais(nome)}</span>
          <div><b>{nome}</b><small>{ehMaster ? "Conta master" : "Aluno"}</small></div>
          <form action={sair}><button type="submit" className="ax-icon-btn" aria-label="Sair da Academy"><LogOut size={16} /></button></form>
        </div>
      </div>
    </aside>
  );
}

export function AcademyTabBar() {
  const ativo = useAtivo();
  return (
    <nav className="ax-tabbar" aria-label="Abas da Academy">
      {ABAS.map(({ href, label, Icone }) => (
        <Link key={href} href={href} className="ax-tab" aria-current={ativo(href) ? "page" : undefined}>
          <Icone size={22} strokeWidth={ativo(href) ? 2.4 : 1.9} aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

