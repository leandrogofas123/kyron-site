import type { Metadata, Viewport } from "next";

import { SITE_URL } from "@/lib/kyron/site";

import "./globals.css";

/*
 * Layout raiz — só o essencial que vale para TODAS as rotas (site, Academy e ERP):
 * <html> e <body>. A tipografia é a fonte padrão do sistema (globals.css),
 * sem webfonts. A casca visual do site vive em (site)/layout.tsx, para NÃO aparecer no ERP.
 */

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kyron Company — Sistemas sob medida, CRM e atendimento com IA",
    template: "%s | Kyron Company",
  },
  description:
    "A Kyron Company estrutura a operação comercial e constrói o sistema que ela precisa: CRM, atendimento com IA no WhatsApp e Instagram, serviço em campo e gestão.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Kyron Company",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyron Company — Sistemas sob medida, CRM e atendimento com IA",
    description:
      "CRM, atendimento com IA no WhatsApp e Instagram, serviço em campo e gestão, a partir do jeito que a sua empresa vende.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1c17",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Aplica o tema salvo antes da pintura, evitando "flash" de tema. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('kyron-tema');if(t)document.documentElement.setAttribute('data-tema',t);}catch(e){}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
