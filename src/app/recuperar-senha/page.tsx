import type { Metadata } from "next";

import { AuthFrame } from "@/components/auth/AuthFrame";
import { AuthAlternativa } from "@/components/auth/campos";
import { SEGMENTO_CONTA } from "@/components/auth/segmentos";
import { FormRecuperarSenha } from "@/components/conta/FormRecuperarSenha";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Recuperar senha",
  description: "Receba um link para redefinir a senha da sua conta Kyron.",
  robots: { index: false, follow: false },
};

export default function RecuperarSenhaPage() {
  return (
    <AuthFrame
      segmento={SEGMENTO_CONTA}
      titulo="Recuperar senha"
      subtitulo="Informe seu e-mail e enviaremos um link para criar uma nova senha."
    >
      <FormRecuperarSenha />
      <div className="kauth-gap-sm">
        <AuthAlternativa texto="Lembrou a senha?" href="/entrar" acao="Entrar" />
      </div>
    </AuthFrame>
  );
}
