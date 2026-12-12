import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { IphoneAcademy } from "@/app/(site)/cursos/IphoneAcademy";
import { AcademyTemaToggle } from "@/components/academy/AcademyTemaToggle";
import { Logo } from "@/components/site/Logo";

import { AcademyAuth } from "./AcademyAuth";
import "../../(site)/cursos/vitrine.css";
import "./login-ios.css";

/**
 * Login da Kyron Academy no mesmo padrão iOS do site (vitrine /cursos):
 * à esquerda, a proposta e o app dentro de um iPhone; à direita, o cartão de
 * acesso no estilo do "Entrar com o ID Apple", com campos em lista agrupada,
 * controle segmentado Entrar / Criar conta e botões em cápsula.
 * No celular fica só o cartão, com a marca em cima.
 * Claro e escuro seguem a mesma escolha do site (data-tema no <html>).
 */
export function AcademyLoginScreen({ erroOAuth }: { erroOAuth: string | null }) {
  return (
    <main className="lg">
      <header className="lg-top">
        <Link href="/" className="lg-back"><ChevronLeft size={20} aria-hidden="true" /> Voltar ao site</Link>
        <AcademyTemaToggle />
      </header>

      <div className="lg-grid">
        <section className="lg-brand" aria-label="Kyron Academy">
          <p className="lg-kicker">Kyron Academy</p>
          <h1 className="lg-h1">Cinco minutos por dia. Um time que vende diferente.</h1>
          <ul className="lg-points">
            <li>Aulas curtas de vendas, atendimento e inteligência artificial</li>
            <li>Revisão do dia de 2 minutos para não esquecer</li>
            <li>Certificado com código de validação</li>
          </ul>
          <div className="kv lg-phone"><IphoneAcademy /></div>
        </section>

        <section className="lg-card-wrap">
          <div className="lg-card">
            <div className="lg-card-brand">
              <Logo href={null} variante="horizontal" altura={24} />
              <span>Academy</span>
            </div>
            <AcademyAuth erroOAuth={erroOAuth} />
          </div>
        </section>
      </div>
    </main>
  );
}
