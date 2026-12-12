import Link from "next/link";
import { ChevronLeft } from "lucide-react";

/** Botão "voltar" do iOS: chevron + nome da tela anterior, na cor de destaque. */
export function VoltarLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="academy-back">
      <ChevronLeft size={22} strokeWidth={2.4} aria-hidden="true" /> {label}
    </Link>
  );
}
