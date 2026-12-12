"use client";

import { useActionState } from "react";
import { Lock, Mail } from "lucide-react";

import { AuthBotao, AuthCampo, AuthLink, AuthMensagem } from "@/components/auth/campos";
import { acaoEntrarErp } from "@/lib/erp/actions";

export function FormEntrarErp() {
  const [estado, formAction, pendente] = useActionState(acaoEntrarErp, null);

  return (
    <form action={formAction} className="kauth-form">
      <AuthCampo rotulo="E-mail" icone={Mail} name="email" type="email" autoComplete="username" required autoFocus placeholder="voce@suaempresa.com.br" />
      <AuthCampo rotulo="Senha" icone={Lock} name="senha" type="password" autoComplete="current-password" required placeholder="••••••••" />
      <AuthMensagem erro={estado?.erro} />
      <AuthBotao pendente={pendente} textoPendente="Entrando…">Entrar</AuthBotao>
      <AuthLink href="/recuperar-senha">Esqueci minha senha</AuthLink>
    </form>
  );
}
