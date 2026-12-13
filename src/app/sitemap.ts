import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/kyron/site";

// Páginas do site institucional da Kyron Company (Next, em src/app/(site)).
export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();
  const paginas: { url: string; priority: number; freq: "weekly" | "monthly" }[] = [
    { url: "/", priority: 1, freq: "weekly" },
    { url: "/sistemas", priority: 0.9, freq: "monthly" },
    { url: "/cursos", priority: 0.8, freq: "weekly" },
    { url: "/cursos/aula-aberta", priority: 0.8, freq: "monthly" },
    { url: "/metodo", priority: 0.8, freq: "monthly" },
    { url: "/planos", priority: 0.8, freq: "monthly" },
    { url: "/por-que-a-kyron", priority: 0.7, freq: "monthly" },
    { url: "/contato", priority: 0.7, freq: "monthly" },
    { url: "/politica-de-privacidade", priority: 0.2, freq: "monthly" },
    { url: "/crm", priority: 0.7, freq: "monthly" },
    { url: "/inteligencia-artificial", priority: 0.7, freq: "monthly" },
    { url: "/sites-e-landing-pages", priority: 0.7, freq: "monthly" },
    { url: "/presenca-digital", priority: 0.7, freq: "monthly" },
    { url: "/advocacia", priority: 0.7, freq: "monthly" },
    { url: "/consultoria-comercial", priority: 0.7, freq: "monthly" },
    { url: "/servico-em-campo", priority: 0.7, freq: "monthly" },
    { url: "/solucoes", priority: 0.7, freq: "monthly" },
    { url: "/projetos", priority: 0.7, freq: "monthly" },
    { url: "/diagnostico", priority: 0.7, freq: "monthly" },
    { url: "/duvidas", priority: 0.7, freq: "monthly" },
    { url: "/kyron-academy", priority: 0.7, freq: "monthly" },
    { url: "/primeira-resposta", priority: 0.7, freq: "monthly" },
    { url: "/retorno-de-propostas", priority: 0.7, freq: "monthly" },
    { url: "/auditoria-digital", priority: 0.7, freq: "monthly" },
    { url: "/reuniao-de-vendas", priority: 0.7, freq: "monthly" },
    { url: "/ia-no-atendimento", priority: 0.7, freq: "monthly" },
  ];
  return paginas.map((p) => ({
    url: `${SITE_URL}${p.url}`,
    lastModified: agora,
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}
