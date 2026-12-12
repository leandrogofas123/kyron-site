import type { Metadata } from "next";
import Link from "next/link";
import { Building2, ChevronRight, Headphones, LogOut } from "lucide-react";

import { ITENS_CONTEUDO, iniciais, linkAjuda } from "@/components/academy/nav-academy";
import { AcademyTemaToggle } from "@/components/academy/AcademyTemaToggle";
import { acaoLogout } from "@/lib/auth/actions";
import { guardaAcademy } from "@/lib/auth/areas";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Mais" };

/** Aba "Mais" do iPhone: o que não cabe nas 4 abas principais, em lista agrupada. */
export default async function MaisPage() {
  const usuario = await guardaAcademy();
  const ehMaster = usuario.papeis.includes("ADMIN_MASTER");
  const sair = acaoLogout.bind(null, "/academy/login");

  return (
    <div style={{ maxWidth: 720 }}>
      <h1 className="ax-large-title">Mais</h1>

      <div className="ax-group" style={{ marginTop: 18 }}>
        <div className="ax-row">
          <span className="ax-avatar" aria-hidden="true">{iniciais(usuario.nome)}</span>
          <div className="ax-row-text"><b>{usuario.nome}</b><small>{usuario.email}</small></div>
        </div>
      </div>

      <p className="ax-group-head" style={{ marginTop: 28 }}>Conteúdo</p>
      <div className="ax-group">
        {ITENS_CONTEUDO.map(({ href, label, Icone, cor }) => (
          <Link key={href} href={href} className="ax-row">
            <span className={`ax-tile ${cor}`} aria-hidden="true"><Icone size={17} strokeWidth={2.2} /></span>
            <div className="ax-row-text"><b>{label}</b></div>
            <ChevronRight size={18} className="ax-chev" aria-hidden="true" />
          </Link>
        ))}
      </div>

      <p className="ax-group-head" style={{ marginTop: 28 }}>Ajustes</p>
      <div className="ax-group">
        <div className="ax-row">
          <span className="ax-tile indigo" aria-hidden="true">◐</span>
          <div className="ax-row-text"><b>Aparência</b><small>Claro ou escuro, igual no site e no ERP</small></div>
          <AcademyTemaToggle />
        </div>
        <a href={linkAjuda()} target="_blank" rel="noopener noreferrer" className="ax-row">
          <span className="ax-tile green" aria-hidden="true"><Headphones size={17} strokeWidth={2.2} /></span>
          <div className="ax-row-text"><b>Falar com a Kyron</b><small>WhatsApp da equipe</small></div>
          <ChevronRight size={18} className="ax-chev" aria-hidden="true" />
        </a>
        {ehMaster && (
          <Link href="/erp" className="ax-row">
            <span className="ax-tile gray" aria-hidden="true"><Building2 size={17} strokeWidth={2.2} /></span>
            <div className="ax-row-text"><b>Ir para o ERP</b></div>
            <ChevronRight size={18} className="ax-chev" aria-hidden="true" />
          </Link>
        )}
      </div>

      <form action={sair} style={{ marginTop: 28 }}>
        <button type="submit" className="ax-group ax-row no-icon" style={{ width: "100%", border: 0, cursor: "pointer", font: "inherit", color: "var(--ax-red)", justifyContent: "center" }}>
          <LogOut size={17} aria-hidden="true" /> Sair da Academy
        </button>
      </form>
    </div>
  );
}
