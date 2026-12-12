"use client";

import { useActionState, useState } from "react";
import Link from "next/link";


import { acaoCadastrar, acaoLogin } from "@/lib/auth/actions";

type Estado = { erro?: string; ok?: boolean; mensagem?: string };

const entrarAcao = acaoLogin.bind(null, "/academy");

export function AcademyAuth({ erroOAuth }: { erroOAuth: string | null }) {
  const [modo, setModo] = useState<"login" | "cadastro">("login");

  return (
    <div className="lg-auth">
      <h2 className="lg-title">{modo === "login" ? "Entrar" : "Criar conta"}</h2>
      <p className="lg-lead">
        {modo === "login"
          ? "Use seu e-mail, Google ou LinkedIn para acessar suas trilhas."
          : "Crie sua conta. A Kyron confere e libera o acesso das suas trilhas."}
      </p>

      {erroOAuth && <p role="alert" className="lg-alert">{erroOAuth}</p>}

      <div className="lg-seg" role="tablist" aria-label="Escolha entre entrar e criar conta">
        <button type="button" role="tab" aria-selected={modo === "login"} data-active={modo === "login"} onClick={() => setModo("login")}>
          Entrar
        </button>
        <button type="button" role="tab" aria-selected={modo === "cadastro"} data-active={modo === "cadastro"} onClick={() => setModo("cadastro")}>
          Criar conta
        </button>
      </div>

      {modo === "login" ? <FormLogin /> : <FormCadastro />}

      <div className="lg-sep"><span>ou</span></div>

      <div className="lg-oauth">
        <a href="/api/auth/google?redirect=/academy" className="lg-pill"><GoogleG /> Continuar com Google</a>
        <a href="/api/auth/linkedin?redirect=/academy" className="lg-pill"><span className="lg-in" aria-hidden="true">in</span> Continuar com LinkedIn</a>
      </div>

      <p className="lg-terms">
        Ao continuar, você concorda com os <Link href="/termos-de-uso">Termos de Uso</Link> e a <Link href="/politica-de-privacidade">Política de Privacidade</Link>.
      </p>
    </div>
  );
}

function FormLogin() {
  const [estado, action, pendente] = useActionState<Estado, FormData>(entrarAcao, {});
  return (
    <form action={action} className="lg-form">
      <div className="lg-fields">
        <label className="lg-field">
          <span>E-mail</span>
          <input name="email" type="email" autoComplete="username" required placeholder="voce@empresa.com" />
        </label>
        <label className="lg-field">
          <span>Senha</span>
          <input name="senha" type="password" autoComplete="current-password" required placeholder="Sua senha" />
        </label>
      </div>

      {estado?.erro && <p role="alert" className="lg-alert">{estado.erro}</p>}

      <button type="submit" className="lg-submit" disabled={pendente}>{pendente ? "Entrando…" : "Entrar"}</button>
      <Link href="/recuperar-senha" className="lg-link">Esqueci minha senha</Link>
    </form>
  );
}

function FormCadastro() {
  const [estado, action, pendente] = useActionState<Estado, FormData>(acaoCadastrar, {});
  return (
    <form action={action} className="lg-form">
      <input type="hidden" name="destino" value="/academy" />
      <div className="lg-fields">
        <label className="lg-field">
          <span>Nome</span>
          <input name="nome" type="text" autoComplete="name" required placeholder="Seu nome completo" />
        </label>
        <label className="lg-field">
          <span>E-mail</span>
          <input name="email" type="email" autoComplete="username" required placeholder="voce@empresa.com" />
        </label>
        <label className="lg-field">
          <span>Senha</span>
          <input name="senha" type="password" autoComplete="new-password" required minLength={6} placeholder="Ao menos 6 caracteres" />
        </label>
      </div>

      {estado?.erro && <p role="alert" className="lg-alert">{estado.erro}</p>}
      {estado?.ok && estado.mensagem && <p role="status" className="lg-ok">{estado.mensagem}</p>}

      <button type="submit" className="lg-submit" disabled={pendente}>{pendente ? "Criando conta…" : "Criar conta"}</button>
    </form>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
    </svg>
  );
}
