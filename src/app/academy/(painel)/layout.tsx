import { CheckCircle2, Circle, LogOut } from "lucide-react";

import { AcademyBusca } from "@/components/academy/AcademyBusca";
import { AcademyShell } from "@/components/academy/AcademySidebar";
import { AcademyTemaToggle } from "@/components/academy/AcademyTemaToggle";
import { NotificacoesBell } from "@/components/academy/NotificacoesBell";
import { getNovidadesAluno } from "@/lib/academy/aluno-dados";
import { acaoLogout } from "@/lib/auth/actions";
import { guardaAcademy } from "@/lib/auth/areas";

/**
 * Casca ÚNICA de toda a área logada da Academy (exceto /academy/login, que tem
 * seu próprio design de página cheia), com os menus no padrão do
 * app.kyroncompany.com (a mesma casca do ERP) e a barra de abas no celular.
 * O aprovado/pendente é checado UMA vez, aqui, não em cada página.
 */
export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  const usuario = await guardaAcademy();
  if (!usuario.aprovado) return <Aguardando nome={usuario.nome} />;

  const novidades = await getNovidadesAluno(20);
  const ehMaster = usuario.papeis.includes("ADMIN_MASTER");

  return (
    <AcademyShell
      usuario={{ nome: usuario.nome, email: usuario.email, papel: ehMaster ? "Administrador" : "Aluno" }}
      ehMaster={ehMaster}
      novidadesCount={novidades.length}
      acaoSair={acaoLogout.bind(null, "/academy/login")}
      busca={<AcademyBusca />}
      extras={<><AcademyTemaToggle /><NotificacoesBell novidades={novidades} /></>}
    >
      <div className="ax-content">{children}</div>
      <footer className="ax-footer">
        <span>© 2026 Kyron Academy</span><span>Aprenda. Pratique. Evolua.</span>
      </footer>
    </AcademyShell>
  );
}

function Aguardando({ nome }: { nome: string }) {
  const sair = acaoLogout.bind(null, "/academy/login");
  const passos = [
    { texto: "Conta criada", feito: true },
    { texto: "A equipe Kyron confere o seu acesso", feito: false, atual: true },
    { texto: "Suas trilhas são liberadas", feito: false },
  ];
  return (
    <main className="ax-pending">
      <div className="ax-pending-card">
        <span className="ax-tile lg tint" style={{ margin: "0 auto" }} aria-hidden="true"><CheckCircle2 size={22} /></span>
        <h1>Sua conta está em análise</h1>
        <p>Olá, {nome}. A equipe Kyron confere o seu vínculo e libera as trilhas do seu cargo. Você recebe o acesso no mesmo e-mail.</p>
        <div className="ax-group ax-steps">
          {passos.map((p) => (
            <div key={p.texto} className="ax-row no-icon">
              {p.feito ? <CheckCircle2 size={20} color="var(--ax-green)" aria-hidden="true" /> : <Circle size={20} color={p.atual ? "var(--ax-tint)" : "var(--ax-label-3)"} aria-hidden="true" />}
              <div className="ax-row-text"><b>{p.texto}</b></div>
              {p.atual && <span className="ax-row-value">Agora</span>}
            </div>
          ))}
        </div>
        <form action={sair}><button type="submit" className="ax-btn ax-btn-tinted"><LogOut size={16} /> Sair</button></form>
      </div>
    </main>
  );
}
