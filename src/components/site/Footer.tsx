import Link from "next/link";

import { BotaoPreferenciasCookies } from "./BotaoPreferenciasCookies";
import { Logo } from "./Logo";
import { KYRON_COMPANY } from "@/lib/kyron/company";
import { CONTATO, linkWhatsApp } from "@/lib/kyron/site";

const CATALOGO = [
  { label: "Sistemas", href: "/sistemas" },
  { label: "Cursos (Academy)", href: "/cursos" },
  { label: "Método", href: "/metodo" },
  { label: "Por que a Kyron", href: "/por-que-a-kyron" },
  { label: "Planos", href: "/planos" },
];

const EMPRESA = [
  { label: "Kyron Academy", href: "/academy/login" },
  { label: "Kyron ERP", href: "/erp/entrar" },
  { label: "Contato", href: "/contato" },
];

export function Footer() {
  const whats = linkWhatsApp();
  const ano = 2026;

  return (
    <footer className="border-t border-[var(--kyron-hairline)] pb-fluid-lg pt-fluid-xl">
      <div className="container-kyron">
        <div className="grid-fluida-4 [--gap:var(--spacing-fluid-lg)]">
          <div>
            <Logo variante="company" altura={32} />
            <p className="mt-fluid-sm max-w-[34ch] text-fluid-xs text-kyron-silver/70">
              Sistemas sob medida, atendimento com IA e consultoria comercial.
              Santa Cruz do Sul/RS, atendendo todo o Brasil.
            </p>
          </div>

          <div>
            <h2 className="kyron-label mb-fluid-xs text-fluid-2xs text-kyron-silver/50">
              Navegar
            </h2>
            <ul>
              {CATALOGO.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-1.5 text-fluid-sm text-kyron-silver transition-colors duration-300 hover:text-kyron-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="kyron-label mb-fluid-xs text-fluid-2xs text-kyron-silver/50">
              Acessos
            </h2>
            <ul>
              {EMPRESA.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-1.5 text-fluid-sm text-kyron-silver transition-colors duration-300 hover:text-kyron-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="kyron-label mb-fluid-xs text-fluid-2xs text-kyron-silver/50">
              Contato
            </h2>
            <ul className="text-fluid-sm text-kyron-silver">
              {whats && (
                <li>
                  <a
                    href={whats}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-1.5 transition-colors duration-300 hover:text-kyron-white"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {CONTATO.email && (
                <li>
                  <a
                    href={`mailto:${CONTATO.email}`}
                    className="block break-words py-1.5 transition-colors duration-300 hover:text-kyron-white"
                  >
                    {CONTATO.email}
                  </a>
                </li>
              )}
              <li className="py-1.5">{KYRON_COMPANY.enderecoPublico}</li>
              <li className="py-1.5 text-kyron-silver/70">
                CNPJ {KYRON_COMPANY.cnpj}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-fluid-lg flex flex-wrap justify-between gap-fluid-xs border-t border-[var(--kyron-hairline)] pt-fluid-md text-fluid-2xs text-kyron-silver/55">
          <p>
            © {ano} Kyron Company · CNPJ {KYRON_COMPANY.cnpj}
          </p>
          <p className="flex flex-wrap gap-fluid-xs">
            <Link href="/politica-de-privacidade" className="inline-block py-1.5 hover:text-kyron-silver">
              Política de Privacidade
            </Link>
            <Link href="/termos-de-uso" className="inline-block py-1.5 hover:text-kyron-silver">
              Termos de Uso
            </Link>
            <BotaoPreferenciasCookies />
          </p>
        </div>
      </div>
    </footer>
  );
}
