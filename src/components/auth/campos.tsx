import Link from "next/link";

/*
 * Peças dos formulários de acesso, no mesmo desenho do app.kyroncompany.com:
 * campo com ícone dentro da caixa, botão Neon Volt, link verde centralizado.
 * Estilos em ./auth.css (importado pelo AuthFrame).
 */

export function AuthCampo({
  rotulo,
  icone: Icone,
  dica,
  ...input
}: { rotulo: string; icone?: React.ElementType; dica?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="kauth-field">
      {rotulo}
      <span className="kauth-input">
        {Icone && <Icone aria-hidden="true" />}
        <input {...input} />
      </span>
      {dica && <span className="kauth-hint">{dica}</span>}
    </label>
  );
}

export function AuthBotao({
  pendente,
  textoPendente,
  children,
}: {
  pendente?: boolean;
  textoPendente?: string;
  children: React.ReactNode;
}) {
  return (
    <button type="submit" disabled={pendente} className="kauth-btn kauth-btn--primary">
      {pendente ? (textoPendente ?? "Aguarde…") : children}
    </button>
  );
}

export function AuthMensagem({ erro, ok }: { erro?: string | null; ok?: string | null }) {
  if (erro) return <p role="alert" className="kauth-msg kauth-msg--erro">{erro}</p>;
  if (ok) return <p role="status" className="kauth-msg kauth-msg--ok">{ok}</p>;
  return null;
}

export function AuthLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="kauth-link">
      {children}
    </Link>
  );
}

/** "Ainda não tem conta? Criar conta" e afins. */
export function AuthAlternativa({ texto, href, acao }: { texto: string; href: string; acao: string }) {
  return (
    <p className="kauth-alt">
      {texto}{" "}
      <Link href={href} className="kauth-link">
        {acao}
      </Link>
    </p>
  );
}

/** Google e LinkedIn, como botões secundários do app. */
export function AuthOAuth({ redirect }: { redirect: string }) {
  const r = encodeURIComponent(redirect);
  return (
    <>
      <div className="kauth-sep kauth-kicker">ou</div>
      <div className="kauth-oauth">
        <a href={`/api/auth/google?redirect=${r}`} className="kauth-btn kauth-btn--secondary">
          <GoogleG /> Continuar com Google
        </a>
        <a href={`/api/auth/linkedin?redirect=${r}`} className="kauth-btn kauth-btn--secondary">
          <span className="kauth-in" aria-hidden="true">in</span> Continuar com LinkedIn
        </a>
      </div>
    </>
  );
}

export function AuthTermos() {
  return (
    <p className="kauth-terms">
      Ao continuar, você concorda com os <Link href="/termos-de-uso">Termos de Uso</Link> e a{" "}
      <Link href="/politica-de-privacidade">Política de Privacidade</Link>.
    </p>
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
