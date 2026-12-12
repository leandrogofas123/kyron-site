import type { SegmentoAuth } from "./AuthFrame";

/*
 * Conteúdo de cada tela de acesso. O formato é um só (AuthFrame); aqui muda
 * só o que cada segmento fala.
 */

export const SEGMENTO_ACADEMY: SegmentoAuth = {
  local: "Kyron Academy — Treinamento de times de venda",
  titulo: "Cinco minutos por dia. Um time que vende",
  destaque: "diferente.",
  texto: "Aulas curtas no celular para o seu time atender melhor e vender mais, todos os dias.",
  pontos: [
    "Aulas de vendas, atendimento e IA",
    "Revisão do dia em 2 minutos",
    "Certificado com código de validação",
  ],
  rotulo: "Acesso do aluno",
  rodape: "Kyron Academy · Conexão segura",
};

export const SEGMENTO_ERP: SegmentoAuth = {
  local: "Kyron ERP — Sistema de gestão",
  titulo: "A operação inteira num lugar só, sob",
  destaque: "controle.",
  texto: "Vendas, estoque, financeiro e equipe no mesmo sistema, com números que fecham.",
  pontos: [
    "Vendas, ordens de serviço e clientes",
    "Estoque, notas e fornecedores",
    "Financeiro, maquininhas e auditoria",
  ],
  rotulo: "Acesso da gestão",
  rodape: "Kyron ERP · Conexão segura",
};

export const SEGMENTO_CLIENTE: SegmentoAuth = {
  local: "Kyron Company — Área do cliente",
  titulo: "Instale e configure com o passo a passo",
  destaque: "certo.",
  texto: "Aulas em vídeo e tutoriais de instalação, liberados para clientes com acesso aprovado.",
  pontos: [
    "Aulas em vídeo de instalação",
    "Tutoriais de automação e produtos Apple",
    "Conteúdo novo sempre que sai",
  ],
  rotulo: "Área do cliente",
  rodape: "Kyron Company · Conexão segura",
};

/** Recuperar e redefinir senha: valem para qualquer conta Kyron. */
export const SEGMENTO_CONTA: SegmentoAuth = {
  local: "Kyron Company — Santa Cruz do Sul, RS",
  titulo: "Uma conta só para tudo da",
  destaque: "Kyron.",
  texto: "Um e-mail e uma senha para entrar em tudo o que estiver liberado para você.",
  pontos: [
    "Kyron Academy",
    "Kyron ERP",
    "Área do cliente",
  ],
  rotulo: "Sua conta Kyron",
  rodape: "Kyron Company · Conexão segura",
};
