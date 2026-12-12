import type { Metadata } from "next";

import { AulaAberta } from "./AulaAberta";

export const metadata: Metadata = {
  title: "Aula aberta: a primeira resposta no WhatsApp | Kyron Academy",
  description: "Aula grátis e sem cadastro da Kyron Academy. Aprenda a responder o primeiro contato no WhatsApp sem perder o cliente, treine com quatro situações e leve os roteiros prontos.",
  alternates: { canonical: "/cursos/aula-aberta" },
};

export default function PaginaAulaAberta() {
  return (
    <>
      <section className="pz-hero" style={{ paddingBottom: 32 }}>
        <div className="pz-wrap pz-center">
          <p className="pz-kicker">Kyron Academy, aula aberta</p>
          <h1 className="pz-h1 pz-h1-pagina" style={{ margin: "0 auto" }}>A primeira resposta no WhatsApp.</h1>
          <p className="pz-lede">Oito minutos, de graça e sem cadastro. Você aprende o método, treina com quatro clientes e sai com o roteiro pronto.</p>
        </div>
      </section>
      <section className="pz-sec" style={{ paddingTop: 0 }}>
        <div className="pz-wrap">
          <AulaAberta />
        </div>
      </section>
    </>
  );
}
