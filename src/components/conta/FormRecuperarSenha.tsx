"use client";

import { useActionState } from "react";
import { Mail } from "lucide-react";

import { AuthBotao, AuthCampo, AuthMensagem } from "@/components/auth/campos";
import { acaoRecuperarSenha } from "@/lib/auth/actions";

export function FormRecuperarSenha() {
  const [estado, formAction, pendente] = useActionState(acaoRecuperarSenha, {});

  if (estado?.ok) {
    return (
      <div className="kauth-form">
        <AuthMensagem ok={estado.mensagem} />
      </div>
    );
  }

  return (
    <form action={formAction} className="kauth-form">
      <AuthCampo rotulo="E-mail da conta" icone={Mail} name="email" type="email" autoComplete="email" required autoFocus placeholder="voce@suaempresa.com.br" />
      <AuthMensagem erro={estado?.erro} />
      <AuthBotao pendente={pendente} textoPendente="Enviando…">Enviar instruções</AuthBotao>
    </form>
  );
}
