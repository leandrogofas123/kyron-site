import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // O lint roda em CI/local; nunca deve derrubar o build de produção (Railway).
  // A checagem de tipos do TypeScript continua ativa neste mesmo passo.
  eslint: { ignoreDuringBuilds: true },
  // O site institucional (home, sistemas, método, planos, contato, privacidade)
  // agora é Next, em src/app/(site). Os endereços antigos em /site/*.html levam
  // para as páginas novas.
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
      [
        ["/site/index.html", "/"], ["/site/sistemas.html", "/sistemas"], ["/site/metodo.html", "/metodo"],
        ["/site/por-que-a-kyron.html", "/por-que-a-kyron"], ["/site/planos.html", "/planos"],
        ["/site/contato.html", "/contato"], ["/site/politica-de-privacidade.html", "/politica-de-privacidade"],
      ].map(([source, destination]) => ({ source, destination, permanent: true, missing: foraDoApp })),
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
