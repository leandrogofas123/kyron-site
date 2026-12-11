import Link from "next/link";

import { KyronLogo, KyronMonograma } from "@/components/marca/KyronLogo";

/**
 * Logotipo da Kyron Company (manual KYRON VERTEX), o mesmo desenho do app.
 *
 * Vetor (SVG), sem PNG: nítido em qualquer densidade de tela. O "KY" usa o
 * acento do tema (Neon Volt no escuro, verde profundo no claro, regra do
 * manual) e o "RON" usa a cor do texto. Variáveis em globals.css
 * (--logo-accent, --logo-ink).
 */

type Props = {
  /** `null` remove o link — usar quando o logo já está dentro de outro link. */
  href?: string | null;
  /** `simbolo` mostra só o "KY". Use em espaços muito estreitos. */
  variante?: "horizontal" | "simbolo" | "company" | "frase";
  /** Altura renderizada em px (convertida para rem). */
  altura?: number;
  /** Mantido por compatibilidade: o SVG é inline e não precisa de preload. */
  prioridade?: boolean;
};

export function Logo({ href = "/", variante = "horizontal", altura = 30 }: Props) {
  const estilo = { height: `${altura / 16}rem`, width: "auto" };
  const marca =
    variante === "simbolo" ? (
      <KyronMonograma className="block" titulo="Kyron Company" />
    ) : (
      <KyronLogo
        variante={variante === "horizontal" ? "palavra" : variante}
        className="block"
        titulo="Kyron Company"
      />
    );

  const comAltura = <span style={estilo} className="inline-flex [&>svg]:h-full [&>svg]:w-auto">{marca}</span>;

  if (!href) return comAltura;

  return (
    <Link
      href={href}
      aria-label="Kyron Company — página inicial"
      className="inline-flex items-center py-1"
    >
      {comAltura}
    </Link>
  );
}
