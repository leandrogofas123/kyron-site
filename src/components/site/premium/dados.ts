/**
 * Conteúdo do site da Kyron Company, num lugar só. Tudo aqui veio do site
 * anterior (aprovado pelo Leandro) e mantém as mesmas promessas: status reais
 * dos módulos, nada de depoimento, preço ou número de cliente inventado.
 * Os exemplos de tela são ilustrativos e vêm marcados como tal.
 */

export const VAZAMENTOS = [
  {
    titulo: "O cliente chamou às 21h. Respondeu às 10h.",
    curto: "A essa hora, ele já fechou com quem respondeu primeiro.",
    longo: "Fora do expediente é justamente quando o dono de empresa tem tempo de pesquisar fornecedor.",
    solucao: "Atendimento com IA nos três canais, respondendo em segundos a qualquer hora.",
    prioridade: "Atendimento e WhatsApp",
  },
  {
    titulo: "O vendedor saiu e levou a carteira no celular.",
    curto: "Histórico, negociações e contatos iam no WhatsApp pessoal dele.",
    longo: "A empresa recomeça do zero com cada substituição.",
    solucao: "CRM com histórico por cliente. A carteira é da empresa, não da pessoa.",
    prioridade: "Funil de vendas e propostas",
  },
  {
    titulo: "A proposta foi enviada. Ninguém voltou a ligar.",
    curto: "Sem lembrete e sem funil, o follow-up depende da memória de alguém.",
    longo: "A maioria das vendas perdidas morre aqui, em silêncio.",
    solucao: "Funil com próximo passo e prazo. O sistema mostra quem precisa de retorno hoje.",
    prioridade: "Funil de vendas e propostas",
  },
  {
    titulo: "O mês fecha na planilha, no dia 10 do mês seguinte.",
    curto: "Você decide olhando para o retrovisor, com números que chegam tarde.",
    longo: "Quando o número chega, o mês já acabou e não dá mais para corrigir a rota.",
    solucao: "Painel atualizado enquanto a equipe trabalha, com margem, conversão e meta.",
    prioridade: "Gestão, estoque e financeiro",
  },
] as const;

export const DIA = [
  { hora: "07h40", area: "CRM", titulo: "Lead do Instagram chega", texto: "A Liz responde no direct e cria a ficha no CRM com origem e interesse.", feito: "Lead criado no CRM" },
  { hora: "09h15", area: "Propostas", titulo: "Proposta em 2 cliques", texto: "O que a Liz coletou vira uma proposta de R$ 47.200 em PDF com a sua marca.", feito: "Proposta gerada" },
  { hora: "11h30", area: "Campo", titulo: "Técnico conclui a OS", texto: "Checklist, foto e assinatura. A Liz avisa o cliente que o serviço foi feito.", feito: "Cliente avisado" },
  { hora: "14h00", area: "Pedidos", titulo: "Pedido cai no financeiro", texto: "A proposta aprovada vira pedido, sem ninguém redigitar.", feito: "Pedido registrado" },
  { hora: "16h20", area: "Funil", titulo: "Retorno na hora certa", texto: "A Liz lembra o vendedor dos 9 negócios parados há mais de 7 dias.", feito: "Lembretes enviados" },
  { hora: "19h20", area: "Atendimento", titulo: "Cliente chama fora do horário", texto: "A Liz responde em segundos com prazo, condições e disponibilidade.", feito: "Respondido na hora" },
  { hora: "22h47", area: "Agenda", titulo: "Visita agendada", texto: "A Liz confirma o horário e define o técnico para segunda.", feito: "Visita agendada" },
  { hora: "23h00", area: "Gestão", titulo: "O dia fecha sozinho", texto: "Painel atualizado. Você abre e vê o resultado do dia.", feito: "Painel atualizado" },
] as const;

export type StatusModulo = "op" | "impl" | "proj";
export const ROTULO_STATUS: Record<StatusModulo, string> = {
  op: "Em operação",
  impl: "Em implantação",
  proj: "Sob projeto",
};

export const MODULOS = [
  {
    id: "atendimento", nome: "Atendimento com IA", status: "impl" as StatusModulo, cor: "#30d158",
    frase: "Responde em segundos, de madrugada e no domingo.",
    texto: "WhatsApp, Instagram e Facebook numa caixa só, com todo contato virando lead.",
    longo: "A IA conhece seus produtos, seus preços e suas regras. Ela tira dúvidas, qualifica o cliente, agenda visitas e passa a conversa para o vendedor certo na hora certa, com todo o histórico.",
    itens: ["WhatsApp, Instagram e Facebook na mesma caixa de entrada", "Treinada com o jeito de falar da sua empresa", "Todo contato vira lead no CRM, com origem e interesse"],
    prioridade: "Atendimento e WhatsApp",
  },
  {
    id: "crm", nome: "CRM e funil de vendas", status: "op" as StatusModulo, cor: "#0a84ff",
    frase: "Nenhuma proposta esquecida. Nenhum cliente sem dono.",
    texto: "Etapas da sua venda, responsável, histórico e aviso de quem ligar hoje.",
    longo: "O funil com as etapas da sua venda, e não as de um software americano. Cada negócio tem responsável, próximo passo e prazo. O sistema avisa quem precisa ligar hoje.",
    itens: ["Histórico completo: a carteira é da empresa, não do vendedor", "Propostas em PDF com a sua marca, geradas do próprio CRM", "Metas por vendedor, cadência de follow-up e prospecção"],
    prioridade: "Funil de vendas e propostas",
  },
  {
    id: "campo", nome: "Serviço em campo", status: "proj" as StatusModulo, cor: "#ff9f0a",
    frase: "Ordem de serviço no celular do técnico, com prova de que foi feita.",
    texto: "App do técnico, checklist, foto, assinatura, PMOC e etiqueta QR.",
    longo: "Para empresas de manutenção, instalação e assistência. O técnico recebe a OS, segue o checklist, tira foto e coleta a assinatura do cliente na hora. O relatório chega pronto ao escritório.",
    itens: ["PMOC com as preventivas geradas automaticamente", "Etiqueta QR em cada equipamento, com o histórico completo", "Hora, local e assinatura registrados em cada visita"],
    prioridade: "Ordens de serviço e equipe de campo",
  },
  {
    id: "gestao", nome: "Gestão e indicadores", status: "op" as StatusModulo, cor: "#bf5af2",
    frase: "O mês da sua empresa numa tela, antes de o mês acabar.",
    texto: "Pedidos, estoque, financeiro e comissões ligados ao comercial.",
    longo: "Pedidos, estoque, financeiro e equipe ligados ao comercial. Os indicadores que importam para o seu negócio, atualizados sozinhos, sem esperar a planilha do dia 10.",
    itens: ["Pedidos, estoque, compras, financeiro e comissões", "Permissões por perfil: cada pessoa vê o que precisa", "Painéis de mercado e viabilidade para decisões de expansão"],
    prioridade: "Gestão, estoque e financeiro",
  },
  {
    id: "academy", nome: "Kyron Academy", status: "op" as StatusModulo, cor: "#ff375f",
    frase: "Sistema sem equipe treinada é só mais uma tela.",
    texto: "Trilhas por cargo, quiz, níveis e certificado, com evolução por pessoa.",
    longo: "A plataforma de treinamento da Kyron ensina sua equipe a vender e a usar o sistema. Trilhas por cargo, aulas curtas, quiz, níveis e certificado. Você acompanha a evolução de cada pessoa.",
    itens: ["Trilhas por cargo, da linha de frente à gestão", "Quiz, níveis e certificado por trilha", "Relatório de evolução por pessoa e por equipe"],
    prioridade: "Ainda não sei, quero um diagnóstico",
  },
] as const;

export const HOJE = [
  "Mensagens espalhadas em 3 celulares e no direct",
  "Orçamento copiado e colado de um arquivo antigo",
  "Pedido repassado por áudio para o financeiro",
  "Ninguém sabe quanto vai fechar este mês",
];
export const COM_KYRON = [
  "Todos os canais numa caixa só, com a IA respondendo na hora",
  "Proposta gerada em 2 cliques com os dados do cliente",
  "Proposta aprovada vira pedido, sem redigitar",
  "Painel do mês atualizado enquanto a equipe trabalha",
];

export const NUMEROS = [
  { n: "8+", t: "anos em operação comercial no varejo, da venda à liderança" },
  { n: "12", t: "anos em tecnologia, com formação em Sistemas de Informação" },
  { n: "90", t: "dias do programa de estruturação comercial que roda junto com o sistema" },
  { n: "1", t: "ponto de contato, do diagnóstico ao suporte. Quem projeta é quem atende" },
];

export const CAPACIDADES = [
  "Atendimento com IA", "WhatsApp oficial", "Instagram", "CRM e funil", "Propostas", "Pedidos",
  "Ordens de serviço", "PMOC", "Etiqueta QR", "Estoque", "Financeiro", "Indicadores", "Treinamento", "LGPD",
];

export const FAQ_HOME = [
  { p: "Quanto tempo até a equipe usar?", r: "Trabalhamos por módulos: o primeiro entra em uso antes do sistema completo. O prazo de cada etapa vem por escrito na proposta." },
  { p: "Quanto custa?", r: "Depende dos módulos e do número de usuários. Depois da demonstração você recebe a proposta fechada, com escopo, prazo e valor." },
  { p: "Já uso outro sistema. Perco tudo?", r: "Não. No diagnóstico avaliamos o que você já tem. Quando o sistema atual permite, integramos. Quando não, migramos os dados com você." },
];

export const FAQ_PLANOS = [
  { p: "Quanto tempo até a equipe usar o sistema?", r: "Depende do plano e do tamanho da operação. Trabalhamos por módulos: o primeiro entra em uso antes do sistema completo, para você ter retorno cedo. O prazo de cada etapa vem por escrito na proposta." },
  { p: "Quanto custa?", r: "O valor depende dos módulos e do número de usuários. Depois da demonstração, você recebe a proposta fechada, com escopo, prazo e valor, para decidir com calma." },
  { p: "A IA vai responder coisa errada para o meu cliente?", r: "A IA é treinada com as suas informações e regras, e passa para um humano o que não souber ou o que você definir: preço especial, reclamação, negociação. Você revisa as conversas e ajusta o comportamento." },
  { p: "Já uso outro sistema. Preciso jogar fora?", r: "Não necessariamente. No diagnóstico avaliamos o que você já tem. Quando o sistema atual permite, integramos. Quando não, migramos os dados com você." },
  { p: "Funciona para a minha empresa?", r: "Atendemos comércio, distribuição, serviços, manutenção e indústria. Como o sistema é construído a partir do seu processo, o que muda de uma empresa para outra são os módulos, não a qualidade." },
  { p: "E a LGPD?", r: "Consentimento nos formulários, acesso por perfil, registro de quem fez o quê e dados exportáveis ou apagáveis a pedido do titular." },
  { p: "Preciso trocar de celular ou comprar equipamento?", r: "Para o CRM e a IA, não: funciona no navegador. Para ordens de serviço em campo, a equipe precisa de celular com câmera, que normalmente já tem." },
];

/** Conteúdo que ensina: três guias curtos, escritos como prática de gestão comercial. */
export const GUIAS = [
  {
    titulo: "Os 5 números para olhar toda segunda-feira",
    intro: "Cinco minutos com eles e você sabe onde a semana precisa de você.",
    itens: [
      ["Contatos novos por canal", "de onde a demanda está vindo e o que secou."],
      ["Tempo até a primeira resposta", "o número que mais pesa em quem pesquisa vários fornecedores."],
      ["Conversão por etapa do funil", "mostra onde a venda trava, e não só quanto entrou."],
      ["Negócios parados há mais de 7 dias", "a lista de ligações da semana."],
      ["Meta x realizado até hoje", "o mês ainda dá para virar."],
    ],
  },
  {
    titulo: "Uma cadência de retorno que não incomoda",
    intro: "Uma sugestão simples para depois de enviar a proposta. Ajuste ao ciclo da sua venda.",
    itens: [
      ["Dia 1", "confirme que a proposta chegou e combine quando conversar."],
      ["Dia 3", "mande algo útil: um caso, uma foto da instalação, uma dúvida comum respondida."],
      ["Dia 7", "pergunte direto o que falta para decidir."],
      ["Dia 15", "encerre com educação e deixe a porta aberta. Muita venda volta aqui."],
    ],
  },
  {
    titulo: "Quatro perguntas que qualificam qualquer cliente",
    intro: "Faça antes do orçamento. A proposta sai mais certa e mais rápida.",
    itens: [
      ["O que você precisa resolver?", "a dor, nas palavras do cliente."],
      ["Para quando?", "o prazo separa quem pesquisa de quem compra."],
      ["Quem mais participa da decisão?", "evita a proposta que morre na mesa de outra pessoa."],
      ["Como vocês fazem hoje?", "mostra o que comparar e o que não pode faltar."],
    ],
  },
] as const;
