import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // O lint roda em CI/local; nunca deve derrubar o build de produção (Railway).
  // A checagem de tipos do TypeScript continua ativa neste mesmo passo.
  eslint: { ignoreDuringBuilds: true },
  // Site institucional (HTML estático em public/site). Só vale no domínio principal:
  // app.kyroncompany.com, /academy, /erp, /manual e a API continuam no Next.
  async rewrites() {
    const foraDoApp = [{ type: "host" as const, value: "app\\..*" }];
    const paginas: [string, string][] = [
      ["/", "/site/index.html"],
      ["/sistemas", "/site/sistemas.html"],
      ["/metodo", "/site/metodo.html"],
      ["/por-que-a-kyron", "/site/por-que-a-kyron.html"],
      ["/planos", "/site/planos.html"],
      ["/contato", "/site/contato.html"],
      ["/politica-de-privacidade", "/site/politica-de-privacidade.html"],
    ];
    return {
      beforeFiles: paginas.map(([source, destination]) => ({ source, destination, missing: foraDoApp })),
      afterFiles: [],
      fallback: [],
    };
  },
  // Rotas da antiga loja (Kyron Tecnologia) apontam para a nova página inicial.
  async redirects() {
    const foraDoApp = [{ type: "host" as const, value: "app\\..*" }];
    return [
      "/produtos", "/produtos/:slug*", "/seminovos", "/monte-seu-kit",
      "/servicos", "/servicos/:slug*", "/orcamento", "/sobre",
    ].map((source) => ({ source, destination: "/", permanent: true, missing: foraDoApp })).concat(
      // Login antigo da loja: quem tem conta entra pela Academy (o master entra nos dois).
      ["/entrar", "/criar-conta"].map((source) => ({
        source, destination: "/academy/login", permanent: false, missing: foraDoApp,
      })),
    );
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
