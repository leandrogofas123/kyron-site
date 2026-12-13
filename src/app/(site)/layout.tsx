import { SiteFrame } from "./SiteFrame";
import { Analytics } from "@/components/site/Analytics";
import { ConsentimentoCookies } from "@/components/site/ConsentimentoCookies";
import { MedicaoKyron } from "@/components/site/MedicaoKyron";
import { ShellSite } from "@/components/site/ShellSite";
import { KYRON_COMPANY } from "@/lib/kyron/company";
import { CONTATO, SITE_URL } from "@/lib/kyron/site";

/**
 * Casca das páginas em Next do site da Kyron Company (a home e as páginas
 * institucionais são HTML estático em public/site). Nunca vale no /erp nem na
 * /academy, que têm casca própria.
 */
const schemaEmpresa = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kyron Company",
  legalName: KYRON_COMPANY.razaoSocial,
  taxID: KYRON_COMPANY.cnpj,
  url: SITE_URL,
  logo: `${SITE_URL}/marca/kyron-horizontal.png`,
  description:
    "Sistemas sob medida, CRM, atendimento com IA e consultoria comercial. Santa Cruz do Sul/RS.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santa Cruz do Sul",
    addressRegion: "RS",
    addressCountry: "BR",
  },
  ...(KYRON_COMPANY.whatsapp && {
    telephone: `+${KYRON_COMPANY.whatsapp.replace(/\D/g, "")}`,
  }),
  ...(CONTATO.email && { email: CONTATO.email }),
};

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteFrame legacy={<>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-kyron-sm focus:bg-kyron-blue focus:px-4 focus:py-2 focus:text-kyron-on-blue"
      >
        Pular para o conteúdo
      </a>

      <ShellSite>{children}</ShellSite></>}>{children}</SiteFrame>
      <ConsentimentoCookies />
      <Analytics />
      <MedicaoKyron />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaEmpresa) }}
      />
    </>
  );
}
