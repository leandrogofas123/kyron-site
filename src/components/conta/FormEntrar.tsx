"use client";

import { useActionState } from "react";
import { Lock, Mail } from "lucide-react";

import { AuthBotao, AuthCampo, AuthLink, AuthMensagem } from "@/components/auth/campos";
import { acaoEntrar } from "@/lib/usuario-actions";

export function FormEntrar() {
  const [estado, formAction, pendente] = useActionState(acaoEntrar, null);

  return (
    <form action={formAction} className="kauth-form">
      <AuthCampo rotulo="E-mail" icone={Mail} name="email" type="email" autoComplete="email" required autoFocus placeholder="voce@suaempresa.com.br" />
      <AuthCampo rotulo="Senha" icone={Lock} name="senha" type="password" autoComplete="current-password" required placeholder="••••••••" />
      <AuthMensagem erro={estado?.erro} />
      <AuthBotao pendente={pendente} textoPendente="Entrando…">Entrar</AuthBotao>
      <AuthLink href="/recuperar-senha">Esqueci minha senha</AuthLink>
    </form>
  );
}
