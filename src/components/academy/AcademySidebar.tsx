"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Headphones, UserRound } from "lucide-react";

import { KyronShell, type ShellGrupo, type ShellItem } from "@/components/shell/KyronShell";
import { ABAS, ITENS_APRENDER, ITENS_CONTEUDO, linkAjuda, type Item } from "./nav-academy";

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
    <Link href="/academy" className="ks-marca-academy" aria-label="Kyron Academy, início">
      <span className="ks-marca-k" aria-hidden="true">K</span>
      {!compact && <span><b>Kyron Academy</b><small>Aprenda. Pratique. Evolua.</small></span>}
    </Link>
  );
}

/**
 * Casca da Academy no padrão do app.kyroncompany.com (a mesma do ERP):
 * lateral por categorias, barra de cima com caminho, busca, novidades,
 * tema e conta. No celular, a gaveta do menu e a barra de abas do iPhone.
 */
export function AcademyShell({
  usuario, ehMaster, novidadesCount, acaoSair, busca, extras, children,
}: {
  usuario: { nome: string; email: string; papel: string };
  ehMaster: boolean;
  novidadesCount: number;
  acaoSair: (formData: FormData) => void | Promise<void>;
  busca: React.ReactNode;
  extras: React.ReactNode;
  children: React.ReactNode;
}) {
  const item = (i: Item, extra: Partial<ShellItem> = {}): ShellItem => ({ label: i.label, href: i.href, icone: <i.Icone />, ...extra });
  const [hoje, ...aprender] = ITENS_APRENDER;
  const grupos: ShellGrupo[] = [
    { label: "Aprender", itens: aprender.map((i) => item(i, i.href === "/academy/trilhas" ? { ativoEm: ["/academy/aula"] } : {})) },
    { label: "Conteúdo", itens: ITENS_CONTEUDO.map((i) => item(i, i.href === "/academy/novidades" && novidadesCount ? { badge: novidadesCount } : {})) },
    ...(ehMaster ? [{ label: "Kyron", itens: [{ label: "Ir para o ERP", href: "/erp", icone: <Building2 /> }] }] : []),
  ];
  return (
    <KyronShell
      chave="academy"
      raiz="/academy"
      rotuloSistema="Kyron Academy"
      className="ax-app"
      marca={<Logo />}
      marcaCompacta={<Logo compact />}
      inicio={item(hoje)}
      grupos={grupos}
      conta={{ label: "Minha conta", href: "/academy/mais", icone: <UserRound /> }}
      busca={busca}
      extras={extras}
      usuario={usuario}
      linksConta={[
        { label: "Minha conta", href: "/academy/mais", icone: <UserRound size={16} aria-hidden="true" /> },
        { label: "Falar com a Kyron", href: linkAjuda(), icone: <Headphones size={16} aria-hidden="true" /> },
        ...(ehMaster ? [{ label: "Ir para o ERP", href: "/erp", icone: <Building2 size={16} aria-hidden="true" /> }] : []),
      ]}
      acaoSair={acaoSair}
      rodapeCelular={<AcademyTabBar />}
    >
      {children}
    </KyronShell>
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

