import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthFrame } from "@/components/auth/AuthFrame";
import { AuthAlternativa } from "@/components/auth/campos";
import { SEGMENTO_CLIENTE } from "@/components/auth/segmentos";
import { FormCriarConta } from "@/components/conta/FormCriarConta";
import { usuarioLogado } from "@/lib/usuario-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Criar conta",
  description:
    "Crie sua conta para acessar as aulas do Manual de Instalação da Kyron.",
  robots: { index: false, follow: false },
};

export default async function CriarContaPage() {
  if (await usuarioLogado()) redirect("/manual");

  return (
    <AuthFrame
      segmento={SEGMENTO_CLIENTE}
      titulo="Criar conta"
      subtitulo="Seu acesso às aulas é liberado após a aprovação da Kyron."
    >
      <FormCriarConta />
      <div className="kauth-gap-sm">
        <AuthAlternativa texto="Já tem conta?" href="/entrar" acao="Entrar" />
      </div>
    </AuthFrame>
  );
}
