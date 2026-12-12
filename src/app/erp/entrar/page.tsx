import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthFrame } from "@/components/auth/AuthFrame";
import { AuthMensagem, AuthOAuth } from "@/components/auth/campos";
import { SEGMENTO_ERP } from "@/components/auth/segmentos";
import { FormEntrarErp } from "@/components/erp/FormEntrarErp";
import { colaboradorLogado } from "@/lib/erp/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ERP Kyron — Entrar",
  robots: { index: false, follow: false },
};

const MENSAGENS: Record<string, string> = {
  "google-config": "O login com Google ainda não foi configurado.",
  "linkedin-config": "O login com LinkedIn ainda não foi configurado.",
  "google-cancelled": "O login com Google foi cancelado.",
  "linkedin-cancelled": "O login com LinkedIn foi cancelado.",
  inactive: "Este acesso está desativado.",
  "oauth-state": "A sessão de login expirou. Tente novamente.",
};

/** Login do ERP no mesmo padrão do login do app.kyroncompany.com. */
export default async function EntrarErpPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  if (await colaboradorLogado()) redirect("/erp");
  const { erro } = await searchParams;
  const mensagem = erro ? MENSAGENS[erro] ?? "Não foi possível concluir o login." : null;

  return (
    <AuthFrame
      segmento={SEGMENTO_ERP}
      titulo="Entrar"
      subtitulo="Acesso restrito à equipe. Use o e-mail do seu cadastro."
    >
      {mensagem && <div className="kauth-gap"><AuthMensagem erro={mensagem} /></div>}
      <FormEntrarErp />
      <AuthOAuth redirect="/erp" />
    </AuthFrame>
  );
}
