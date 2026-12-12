import { KyronLogo } from "@/components/marca/KyronLogo";
import { BotaoPreferenciasCookies } from "@/components/site/BotaoPreferenciasCookies";
import { KYRON_COMPANY } from "@/lib/kyron/company";

const NAVEGAR = [
  { label: "Sistemas", href: "/sistemas" },
  { label: "Método", href: "/metodo" },
  { label: "Por que a Kyron", href: "/por-que-a-kyron" },
  { label: "Planos", href: "/planos" },
];
const ACADEMY = [
  { label: "Cursos", href: "/cursos" },
  { label: "Aula aberta grátis", href: "/cursos/aula-aberta" },
  { label: "Entrar na Academy", href: "/academy/login" },
  { label: "Entrar no ERP", href: "/erp/entrar" },
  { label: "Kyron para escritórios", href: "https://adv.kyroncompany.com" },
];

export function RodapePremium({ numero, email }: { numero: string; email?: string | null }) {
  const tel = numero.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
  return (
    <footer className="pz pz-rodape">
      <div className="pz-wrap">
        <div className="pz-rodape-grid">
          <div>
            <KyronLogo variante="company" className="h-[30px] w-auto" />
            <p style={{ margin: "16px 0 0", maxWidth: "30ch" }}>
              Sistemas sob medida, atendimento com IA e consultoria comercial.
            </p>
          </div>
          <div>
            <h3>Navegar</h3>
            <ul>{NAVEGAR.map((i) => <li key={i.href}><a href={i.href}>{i.label}</a></li>)}</ul>
          </div>
          <div>
            <h3>Academy e acessos</h3>
            <ul>{ACADEMY.map((i) => <li key={i.href}><a href={i.href}>{i.label}</a></li>)}</ul>
          </div>
          <div>
            <h3>Contato</h3>
            <ul>
              <li><a href={`https://wa.me/${numero}`} target="_blank" rel="noopener">{tel}</a></li>
              {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
              <li>Santa Cruz do Sul/RS, atendendo todo o Brasil</li>
            </ul>
          </div>
        </div>
        <div className="pz-rodape-base">
          <span>© 2026 Kyron Company. CNPJ {KYRON_COMPANY.cnpj}</span>
          <span style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            <a href="/politica-de-privacidade">Política de privacidade</a>
            <a href="/termos-de-uso">Termos de uso</a>
            <BotaoPreferenciasCookies />
          </span>
        </div>
      </div>
    </footer>
  );
}
