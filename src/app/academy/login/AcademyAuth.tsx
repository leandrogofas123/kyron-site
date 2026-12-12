"use client";

import { useActionState, useState } from "react";
import { Lock, Mail, User } from "lucide-react";

import { AuthFrame } from "@/components/auth/AuthFrame";
import { AuthBotao, AuthCampo, AuthLink, AuthMensagem, AuthOAuth, AuthTermos } from "@/components/auth/campos";
import { SEGMENTO_ACADEMY } from "@/components/auth/segmentos";
import { acaoCadastrar, acaoLogin } from "@/lib/auth/actions";

type Estado = { erro?: string; ok?: boolean; mensagem?: string };

const entrarAcao = acaoLogin.bind(null, "/academy");

/**
 * Entrar e Criar conta da Academy, na moldura única de acesso da Kyron.
 * Google e LinkedIn continuam como opção, em botões secundários.
 */
export function AcademyAuth({ erroOAuth }: { erroOAuth: string | null }) {
  const [modo, setModo] = useState<"login" | "cadastro">("login");
  const login = modo === "login";

  return (
    <AuthFrame
      segmento={SEGMENTO_ACADEMY}
      titulo={login ? "Entrar" : "Criar conta"}
      subtitulo={
        login
          ? "Acesse suas trilhas com o e-mail da sua conta."
          : "Crie sua conta. A Kyron confere e libera o acesso das suas trilhas."
      }
    >
      {erroOAuth && <div className="kauth-gap"><AuthMensagem erro={erroOAuth} /></div>}

      {login ? <FormLogin /> : <FormCadastro />}

      <p className="kauth-alt kauth-gap-sm">
        {login ? "Ainda não tem conta?" : "Já tem conta?"}{" "}
        <button type="button" className="kauth-link" onClick={() => setModo(login ? "cadastro" : "login")}>
          {login ? "Criar conta" : "Entrar"}
        </button>
      </p>

      <AuthOAuth redirect="/academy" />
      <AuthTermos />
    </AuthFrame>
  );
}

function FormLogin() {
  const [estado, action, pendente] = useActionState<Estado, FormData>(entrarAcao, {});
  return (
    <form action={action} className="kauth-form">
      <AuthCampo rotulo="E-mail" icone={Mail} name="email" type="email" autoComplete="username" required placeholder="voce@suaempresa.com.br" />
      <AuthCampo rotulo="Senha" icone={Lock} name="senha" type="password" autoComplete="current-password" required placeholder="••••••••" />
      <AuthMensagem erro={estado?.erro} />
      <AuthBotao pendente={pendente} textoPendente="Entrando…">Entrar</AuthBotao>
      <AuthLink href="/recuperar-senha">Esqueci minha senha</AuthLink>
    </form>
  );
}

function FormCadastro() {
  const [estado, action, pendente] = useActionState<Estado, FormData>(acaoCadastrar, {});
  return (
    <form action={action} className="kauth-form">
      <input type="hidden" name="destino" value="/academy" />
      <AuthCampo rotulo="Nome" icone={User} name="nome" type="text" autoComplete="name" required placeholder="Seu nome completo" />
      <AuthCampo rotulo="E-mail" icone={Mail} name="email" type="email" autoComplete="username" required placeholder="voce@suaempresa.com.br" />
      <AuthCampo rotulo="Senha" icone={Lock} name="senha" type="password" autoComplete="new-password" required minLength={6} placeholder="Ao menos 6 caracteres" />
      <AuthMensagem erro={estado?.erro} ok={estado?.ok ? estado.mensagem : null} />
      <AuthBotao pendente={pendente} textoPendente="Criando conta…">Criar conta</AuthBotao>
    </form>
  );
}
