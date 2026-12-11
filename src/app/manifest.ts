import type { MetadataRoute } from "next";

/*
 * Web app manifest — nome, cor e ícone quando o site é "adicionado à tela
 * inicial" no celular. Fecha o aviso de PWA do Lighthouse e melhora a cara do
 * atalho no telefone do cliente.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kyron Company",
    short_name: "Kyron",
    description:
      "Sistemas sob medida, CRM, atendimento com IA e consultoria comercial.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d1c17",
    theme_color: "#0d1c17",
    icons: [
      {
        src: "/marca/kyron-simbolo.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
