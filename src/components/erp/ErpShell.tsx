"use client";

import type { ReactNode } from "react";

import { Logo } from "@/components/site/Logo";
import { BuscaPilula, KyronShell, type ShellAcao, type ShellItem } from "@/components/shell/KyronShell";
import { acaoSairErp } from "@/lib/erp/actions";

import { ErpTemaToggle } from "./ErpTemaToggle";

type Item = { label: string; href: string; icone: string };
type Grupo = { label: string; icone: string; itens: Item[] };

/** Ícones de linha (stroke). Um por seção do ERP. */
const I: Record<string, ReactNode> = {
  // dashboard/notas/ordens/financeiro: mesmo traçado do lucide-react (já é
  // dependência do projeto) — desenhados como um conjunto, com peso óptico
  // consistente entre si. Os hand-drawn antigos (principalmente "notas" e
  // "ordens") tinham proporções diferentes e pareciam "de tamanhos diferentes"
  // mesmo com o mesmo tamanho de caixa (viewBox 24×24, prop `tamanho` igual).
  dashboard: <><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></>,
  pdv: <path d="M13 2 3 14h7l-1 8 10-12h-7z" />,
  analytics: <><path d="M3 3v18h18" /><path d="M7 14l4-4 3 3 5-6" /></>,
  produtos: <><path d="M21 8l-9-5-9 5 9 5 9-5z" /><path d="M3 8v8l9 5 9-5V8" /></>,
  estoque: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>,
  inventario: <><path d="M9 11l3 3 5-5" /><rect x="4" y="3" width="16" height="18" rx="2" /></>,
  ordens: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />,
  notas: <><path d="M12 17V7" /><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" /><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" /></>,
  fornecedores: <><rect x="1" y="6" width="14" height="11" rx="1" /><path d="M15 9h4l3 3v5h-7z" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="19" r="2" /></>,
  clientes: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  financeiro: <><path d="M12 1v22" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
  notificacoes: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></>,
  colaboradores: <><circle cx="9" cy="8" r="3" /><path d="M3 21a6 6 0 0 1 12 0" /><path d="M16 3.5a3 3 0 0 1 0 5.8M18 21a5 5 0 0 0-3-4.6" /></>,
  integracoes: <><path d="M9 2v6M15 2v6" /><path d="M6 8h12v4a6 6 0 0 1-12 0z" /><path d="M12 18v4" /></>,
  aulas: <><path d="M2 7l10-4 10 4-10 4z" /><path d="M6 10v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /></>,
  configuracoes: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 15H3a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 4.6 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3.6V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1h.1a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.4 1z" /></>,
  auditoria: <><path d="M3 3v5h5" /><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" /><path d="M12 7v5l3 2" /></>,
};

function Icone({ nome }: { nome: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {I[nome] ?? I.dashboard}
    </svg>
  );
}

/**
 * Menu do ERP no mesmo padrão do app.kyroncompany.com: Início no topo,
 * grupos por categoria, barra de cima com caminho, busca de clientes, ação
 * rápida, tema e conta. A casca é a mesma da Academy (KyronShell).
 */
export function ErpShell({
  atalhos,
  grupos,
  usuario,
  children,
}: {
  atalhos: Item[];
  grupos: Grupo[];
  usuario: { nome: string; papel: string };
  children: ReactNode;
}) {
  const item = (i: Item): ShellItem => ({ label: i.label, href: i.href, icone: <Icone nome={i.icone} /> });
  const inicio = item(atalhos.find((a) => a.href === "/erp") ?? { label: "Dashboard", href: "/erp", icone: "dashboard" });
  const todos = grupos.flatMap((g) => g.itens);
  const tem = (href: string) => todos.some((i) => i.href === href);

  const acoes: ShellAcao[] = [
    ...(tem("/erp/produtos") ? [{ label: "Novo produto", href: "/erp/produtos/novo" }] : []),
    ...atalhos.filter((a) => a.href !== "/erp").map((a) => ({ label: `Abrir ${a.label.toLowerCase()}`, href: a.href })),
  ];

  return (
    <KyronShell
      chave="erp"
      raiz="/erp"
      rotuloSistema="Kyron ERP"
      marca={<Logo href="/erp" variante="horizontal" altura={22} />}
      marcaCompacta={<Logo href="/erp" variante="simbolo" altura={20} />}
      inicio={{ ...inicio, label: "Início / Dashboard" }}
      grupos={grupos.map((g) => ({ label: g.label, itens: g.itens.map(item) }))}
      busca={tem("/erp/clientes") ? <BuscaPilula action="/erp/clientes" placeholder="Buscar cliente ou telefone" /> : undefined}
      acoes={acoes}
      extras={<ErpTemaToggle />}
      usuario={{ nome: usuario.nome, papel: usuario.papel }}
      acaoSair={acaoSairErp}
    >
      {children}
    </KyronShell>
  );
}
