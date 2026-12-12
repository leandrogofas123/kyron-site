import type { ReactNode } from "react";

import { FolhaDemo } from "@/components/site/premium/FolhaDemo";
import { BarraTopo } from "@/components/site/premium/BarraTopo";
import { Movimento } from "@/components/site/premium/Movimento";
import { RodapePremium } from "@/components/site/premium/RodapePremium";
import "@/components/site/premium/premium.css";
import { KYRON_COMPANY } from "@/lib/kyron/company";

/**
 * Casca de todas as páginas do site da Kyron Company (home, institucionais,
 * cursos, termos e senha): a ilha de navegação no topo, a folha de
 * demonstração e o rodapé. O /erp e a /academy têm casca própria.
 */
export function ShellSite({ children }: { children: ReactNode }) {
  const numero = (KYRON_COMPANY.whatsapp ?? "5551982148520").replace(/\D/g, "");
  return (
    <div className="pz pz-casca">
      <BarraTopo />
      <Movimento />
      <main id="conteudo">{children}</main>
      <RodapePremium numero={numero} email={KYRON_COMPANY.email} />
      <FolhaDemo numero={numero} />
    </div>
  );
}
