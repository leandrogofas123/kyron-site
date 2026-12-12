import {
  Award, BarChart3, BookOpen, Ellipsis, Home, Library, Repeat2, Sparkles, Trophy,
  type LucideIcon,
} from "lucide-react";

import { KYRON_COMPANY } from "@/lib/kyron/company";

/** Itens de navegação da Academy: usados pela barra lateral, pelas abas e pela aba "Mais" (servidor). */
export type Item = { href: string; label: string; Icone: LucideIcon; cor: string };

export const ITENS_APRENDER: Item[] = [
  { href: "/academy", label: "Hoje", Icone: Home, cor: "tint" },
  { href: "/academy/trilhas", label: "Trilhas", Icone: BookOpen, cor: "green" },
  { href: "/academy/revisao", label: "Revisão do dia", Icone: Repeat2, cor: "indigo" },
  { href: "/academy/progresso", label: "Meu progresso", Icone: BarChart3, cor: "orange" },
];

export const ITENS_CONTEUDO: Item[] = [
  { href: "/academy/novidades", label: "Novidades", Icone: Sparkles, cor: "pink" },
  { href: "/academy/biblioteca", label: "Biblioteca", Icone: Library, cor: "teal" },
  { href: "/academy/certificados", label: "Certificados", Icone: Award, cor: "yellow" },
  { href: "/academy/conquistas", label: "Conquistas", Icone: Trophy, cor: "purple" },
];

export const ABAS: { href: string; label: string; Icone: LucideIcon }[] = [
  { href: "/academy", label: "Hoje", Icone: Home },
  { href: "/academy/trilhas", label: "Trilhas", Icone: BookOpen },
  { href: "/academy/revisao", label: "Revisão", Icone: Repeat2 },
  { href: "/academy/progresso", label: "Progresso", Icone: BarChart3 },
  { href: "/academy/mais", label: "Mais", Icone: Ellipsis },
];

export function linkAjuda() {
  return `https://wa.me/${KYRON_COMPANY.whatsapp}?text=${encodeURIComponent("Oi! Preciso de ajuda na Kyron Academy.")}`;
}

export function iniciais(nome: string): string {
  return nome.split(" ").filter(Boolean).slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();
}
