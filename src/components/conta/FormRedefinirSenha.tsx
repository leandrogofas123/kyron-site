"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Lock } from "lucide-react";

import { AuthBotao, AuthCampo, AuthMensagem } from "@/components/auth/campos";
import { acaoRedefinirSenha } from "@/lib/auth/actions";

export function FormRedefinirSenha({ token }: { token: string }) {
  const [estado, formAction, pendente] = useActionState(acaoRedefinirSenha, {});

  if (estado?.ok) {
    return (
      <div className="kauth-form">
        <AuthMensagem ok={estado.mensagem} />
        <Link href="/academy/login" className="kauth-btn kauth-btn--primary">
          Ir para o login
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="kauth-form">
      <input type="hidden" name="token" value={token} />
      <AuthCampo rotulo="Nova senha" icone={Lock} name="senha" type="password" autoComplete="new-password" minLength={6} required autoFocus placeholder="Ao menos 6 caracteres" />
      <AuthMensagem erro={estado?.erro} />
      <AuthBotao pendente={pendente} textoPendente="Salvando…">Salvar nova senha</AuthBotao>
    </form>
  );
}
