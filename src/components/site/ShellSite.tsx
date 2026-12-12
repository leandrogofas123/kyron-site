import Link from "next/link";
import type { ReactNode } from "react";

import { EntrarMenu } from "./EntrarMenu";
import { Footer } from "./Footer";
import { Logo } from "./Logo";
import { TemaToggle } from "./TemaToggle";

/**
 * Casca das páginas em Next do site (termos, senha, manual legado). A home e
 * as páginas institucionais são HTML estático em public/site, com o mesmo topo:
 * logo, menu, claro/escuro e o botão discreto "Entrar" (ERP ou Academy).
 */
const MENU = [
  { label: "Sistemas", href: "/sistemas" },
  { label: "Academy", href: "/cursos" },
  { label: "Método", href: "/metodo" },
  { label: "Por que a Kyron", href: "/por-que-a-kyron" },
  { label: "Planos", href: "/planos" },
  { label: "Contato", href: "/contato" },
];

export function ShellSite({ children }: { children: ReactNode }) {
  return (
    <div>
      <header className="sticky top-0 z-40 border-b border-[var(--kyron-hairline)] bg-kyron-black/72 backdrop-blur-xl backdrop-saturate-150">
        <div className="container-kyron flex min-h-[3.75rem] flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2">
          <Logo variante="company" altura={30} />
          <nav aria-label="Principal" className="order-3 flex w-full gap-1 overflow-x-auto md:order-none md:w-auto">
            {MENU.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full px-3.5 py-2 text-[0.88rem] font-medium text-kyron-silver transition-colors hover:bg-kyron-surface hover:text-kyron-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <TemaToggle />
            <EntrarMenu />
            <Link
              href="/contato"
              className="hidden h-9 items-center rounded-full bg-kyron-blue px-4 text-[0.85rem] font-semibold text-kyron-on-blue transition-transform hover:-translate-y-px sm:inline-flex"
            >
              Solicitar demonstração
            </Link>
          </div>
        </div>
      </header>
      <main id="conteudo">{children}</main>
      <Footer />
    </div>
  );
}
