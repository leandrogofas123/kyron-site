"use client";
import { usePathname } from "next/navigation";
const pages = new Set(["/","/sistemas","/crm","/inteligencia-artificial","/sites-e-landing-pages","/presenca-digital","/advocacia","/consultoria-comercial","/servico-em-campo","/solucoes","/metodo","/planos","/por-que-a-kyron","/projetos","/diagnostico","/contato","/duvidas","/kyron-academy","/primeira-resposta","/retorno-de-propostas","/auditoria-digital","/reuniao-de-vendas","/ia-no-atendimento"]);
export function SiteFrame({legacy,children}:{legacy:React.ReactNode; children:React.ReactNode}) {
  const path = usePathname() || "/";
  return <>{pages.has(path) ? children : legacy}</>;
}
