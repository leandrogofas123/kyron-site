import type { Metadata } from "next";

import { AuthFrame } from "@/components/auth/AuthFrame";
import { AuthMensagem } from "@/components/auth/campos";
import { SEGMENTO_CONTA } from "@/components/auth/segmentos";
import { FormRedefinirSenha } from "@/components/conta/FormRedefinirSenha";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Redefinir senha",
  robots: { index: false, follow: false },
};

export default async function RedefinirSenhaPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  return (
    <AuthFrame
      segmento={SEGMENTO_CONTA}
      titulo="Nova senha"
      subtitulo="Crie uma nova senha para sua conta."
    >
      {token ? (
        <FormRedefinirSenha token={token} />
      ) : (
        <div className="kauth-form">
          <AuthMensagem erro="Link inválido. Solicite uma nova redefinição de senha." />
          <a href="/recuperar-senha" className="kauth-btn kauth-btn--primary">Recuperar senha</a>
        </div>
      )}
    </AuthFrame>
  );
}
