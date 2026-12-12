"use client";

import { useActionState } from "react";
import { Lock, Mail, User } from "lucide-react";

import { AuthBotao, AuthCampo, AuthMensagem } from "@/components/auth/campos";
import { acaoCriarConta } from "@/lib/usuario-actions";

export function FormCriarConta() {
  const [estado, formAction, pendente] = useActionState(acaoCriarConta, null);

  return (
    <form action={formAction} className="kauth-form">
      <AuthCampo rotulo="Nome" icone={User} name="nome" autoComplete="name" required autoFocus placeholder="Seu nome completo" />
      <AuthCampo rotulo="E-mail" icone={Mail} name="email" type="email" autoComplete="email" required placeholder="voce@suaempresa.com.br" />
      <AuthCampo rotulo="Senha" icone={Lock} name="senha" type="password" autoComplete="new-password" minLength={8} required placeholder="••••••••" dica="Mínimo de 8 caracteres." />
      <AuthMensagem erro={estado?.erro} />
      <AuthBotao pendente={pendente} textoPendente="Criando conta…">Criar conta</AuthBotao>
    </form>
  );
}
