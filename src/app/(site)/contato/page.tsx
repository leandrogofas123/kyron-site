import type { Metadata } from "next";

import { FormDemo } from "@/components/site/premium/FormDemo";
import { KYRON_COMPANY } from "@/lib/kyron/company";

export const metadata: Metadata = {
  title: "Contato e demonstração | Kyron Company",
  description: "Veja o sistema com o cenário da sua empresa. Online ou presencial em Santa Cruz do Sul. Resposta pelo WhatsApp no mesmo dia útil.",
  alternates: { canonical: "/contato" },
};

export default function Contato() {
  const numero = (KYRON_COMPANY.whatsapp ?? "5551982148520").replace(/\D/g, "");
  const tel = numero.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
  return (
    <section className="pz-hero">
      <div className="pz-wrap pz-contato">
        <div>
          <p className="pz-kicker">Solicitar demonstração</p>
          <h1 className="pz-h1 pz-h1-pagina">Veja o sistema com o cenário da sua empresa.</h1>
          <p className="pz-lede">Online ou presencial em Santa Cruz do Sul. Você mostra como vende hoje e a gente mostra o que dá para organizar, com telas de verdade.</p>
          <ul className="pz-checks">
            <li>Sem compromisso e sem proposta empurrada</li>
            <li>Você sai com o diagnóstico dos seus vazamentos</li>
            <li>Resposta pelo WhatsApp no mesmo dia útil</li>
          </ul>
          <div className="pz-cartao" style={{ marginTop: 28, border: "1px solid var(--pz-line)", borderRadius: 12, background: "var(--pz-bg)" }}>
            <small>Prefere falar agora</small>
            <b><a href={`https://wa.me/${numero}`} target="_blank" rel="noopener" style={{ color: "inherit", textDecoration: "none" }}>{tel}</a></b>
            {KYRON_COMPANY.email && <p><a className="pz-link" href={`mailto:${KYRON_COMPANY.email}`}>{KYRON_COMPANY.email}</a></p>}
            <p>Santa Cruz do Sul/RS, atendimento remoto em todo o Brasil.</p>
          </div>
        </div>
        <div className="pz-contato-form">
          <FormDemo numero={numero} comEquipe origem="Página de contato" />
          <p className="pz-note" style={{ margin: "22px 0 0" }}>
            Ainda explorando? <a className="pz-link" style={{ fontSize: 13 }} href="/sistemas">Ver os sistemas</a> ou <a className="pz-link" style={{ fontSize: 13 }} href="/planos">ver os planos</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
