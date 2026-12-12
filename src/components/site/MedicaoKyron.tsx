import Script from "next/script";

const CHAVE = process.env.NEXT_PUBLIC_KYRON_SITE_KEY?.trim() ?? "";
const APP = (process.env.NEXT_PUBLIC_KYRON_APP_URL ?? "https://app.kyroncompany.com").replace(/\/$/, "");

/**
 * Medição própria da Kyron (aparece no app, em Marketing → Sites).
 *
 * Diferente do Google Analytics, não usa cookie, não guarda IP e não lê o que a
 * pessoa digita: por isso carrega sem esperar o banner de cookies. Mede páginas,
 * origem, cliques em WhatsApp/telefone/e-mail/links e envios de formulário (só o nome).
 * Sem NEXT_PUBLIC_KYRON_SITE_KEY, não carrega nada.
 */
export function MedicaoKyron() {
  if (!/^[a-f0-9]{32}$/.test(CHAVE)) return null;
  return <Script src={`${APP}/k.js`} data-site={CHAVE} strategy="afterInteractive" />;
}
