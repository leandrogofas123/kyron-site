import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthFrame } from "@/components/auth/AuthFrame";
import { AuthAlternativa } from "@/components/auth/campos";
import { SEGMENTO_CLIENTE } from "@/components/auth/segmentos";
import { FormEntrar } from "@/components/conta/FormEntrar";
import { usuarioLogado } from "@/lib/usuario-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Acesse as aulas do Manual de Instalação da Kyron.",
  robots: { index: false, follow: false },
};

/** Login da área do cliente (Manual de Instalação), no padrão do app. */
export default async function EntrarPage() {
  if (await usuarioLogado()) redirect("/manual");

  return (
    <AuthFrame
      segmento={SEGMENTO_CLIENTE}
      titulo="Entrar"
      subtitulo="Acesse as aulas do Manual de Instalação."
    >
      <FormEntrar />
      <div className="kauth-gap-sm">
        <AuthAlternativa texto="Ainda não tem conta?" href="/criar-conta" acao="Criar conta" />
      </div>
    </AuthFrame>
  );
}
