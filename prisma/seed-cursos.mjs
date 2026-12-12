// Modelos de curso da Kyron Academy (dez/2026) — RASCUNHO, só a equipe vê.
//
// Cada modelo cria: 1 trilha em RASCUNHO (módulos e aulas já prontos lá
// dentro, então publicar a trilha é 1 clique) + 1 curso da vitrine em
// RASCUNHO, sem preço e sem link de pagamento (quem define é o dono).
//
// Idempotente e conservador: se o curso (slug) já existe, NÃO mexe em nada —
// nem no curso, nem na trilha. Edições feitas no ERP nunca são sobrescritas.
//
// Formato pensado para varejo e comercial: aulas de leitura de ~5 minutos,
// um exercício prático no fim de cada uma e uma avaliação curta por módulo
// (as perguntas alimentam a Revisão do dia do aluno).

import { COMPLEMENTOS, TREINAMENTOS } from "./seed-treinamentos.mjs";

const MODELOS = [
  {
    curso: {
      slug: "vendedor-de-loja-que-converte",
      titulo: "Vendedor de Loja que Converte",
      subtitulo: "Abordagem, descoberta, objeções e fechamento para quem vende no balcão.",
      categoria: "Vendas",
      descricao:
        "Um treinamento direto ao ponto para o vendedor de loja física: como abrir a conversa sem parecer insistente, descobrir o que o cliente precisa, mostrar valor em vez de preço, responder às objeções mais comuns e fechar com venda adicional. Aulas curtas para fazer entre um atendimento e outro.",
      paraQuem: [
        "Vendedores de loja física que querem vender mais sem pressionar o cliente",
        "Quem está começando no varejo e quer um método simples para seguir",
        "Gerentes que precisam de um padrão de atendimento para o time",
      ].join("\n"),
      aprendizados: [
        "Abrir a conversa nos primeiros segundos sem a resposta \"só estou olhando\"",
        "Fazer as perguntas certas para descobrir a necessidade real",
        "Apresentar benefícios e demonstrar o produto na mão do cliente",
        "Responder às objeções de preço, prazo e \"vou pensar\"",
        "Fechar a venda e oferecer o complemento certo",
        "Fazer o pós-venda pelo WhatsApp que traz o cliente de volta",
      ].join("\n"),
      cargaHoraria: "Cerca de 1 hora, em aulas de 5 minutos",
      formato: "Online, no seu ritmo",
    },
    trilha: { slug: "vendedor-de-loja-que-converte", nome: "Vendedor de Loja que Converte", nivel: "N1", sigla: "VLC", corHex: "#7CFF00" },
    modulos: [
      {
        nome: "Abordagem que abre conversa",
        aulas: [
          {
            titulo: "Os primeiros segundos do atendimento",
            resumo: "Como receber o cliente sem a pergunta que gera \"só estou olhando\".",
            texto: `"Posso ajudar?" é a pergunta mais fácil de recusar no varejo. A resposta automática é "só estou olhando" — e a conversa acaba antes de começar.

O que funciona melhor:
• Cumprimente em até 10 segundos, com contato visual e um sorriso. O cliente precisa saber que foi visto.
• Dê espaço: deixe ele olhar por alguns instantes antes de chegar perto.
• Abra com um comentário sobre o que ele está olhando, não com uma oferta de ajuda. Ex.: "Esse modelo chegou esta semana, a bateria dele é o que mais chama atenção."
• Faça uma pergunta aberta logo depois: "É para você ou para presente?"

Por que funciona: um comentário sobre o produto não pede um "sim" ou "não". Ele convida o cliente a responder com informação — e informação é o que você precisa para vender.

NA PRÁTICA
Nos próximos 3 atendimentos, troque o "Posso ajudar?" por um comentário sobre o produto + uma pergunta aberta. Anote qual frase gerou mais conversa.`,
          },
          {
            titulo: "Perguntas que descobrem a necessidade",
            resumo: "O roteiro de 4 perguntas para entender o que o cliente quer de verdade.",
            texto: `Vendedor que fala mais do que pergunta vende no escuro. Antes de mostrar qualquer produto, descubra:

1. PARA QUÊ — "Para que você vai usar no dia a dia?"
2. COMO É HOJE — "O que você usa hoje? O que te incomoda nele?"
3. O QUE NÃO PODE FALTAR — "Se tivesse que escolher uma coisa que não pode faltar, qual seria?"
4. QUANDO — "Para quando você precisa?"

Regras de ouro:
• Uma pergunta por vez. Espere a resposta inteira.
• Repita com as palavras do cliente: "Então você precisa de algo que aguente o dia todo fora de casa, certo?" Isso mostra que você ouviu e evita mal-entendido.
• Só pergunte sobre orçamento depois de entender a necessidade. Começar pelo preço transforma a conversa em comparação de valor.

NA PRÁTICA
Escreva as 4 perguntas num papel perto do caixa. No próximo atendimento, faça todas antes de mostrar o primeiro produto.`,
          },
        ],
        quiz: [
          { p: "Por que \"Posso ajudar?\" costuma funcionar mal na abordagem?", a: ["Porque é fácil de recusar e encerra a conversa", "Porque é uma pergunta longa demais", "Porque o cliente não entende a pergunta"], c: 0 },
          { p: "Qual é a melhor forma de abrir a conversa?", a: ["Falar o preço do produto", "Um comentário sobre o que o cliente está olhando e uma pergunta aberta", "Perguntar quanto ele quer gastar"], c: 1 },
          { p: "Quando perguntar sobre o orçamento?", a: ["Logo no início", "Depois de entender a necessidade", "Nunca"], c: 1 },
        ],
      },
      {
        nome: "Apresentar valor, não preço",
        aulas: [
          {
            titulo: "Benefício antes de característica",
            resumo: "Traduza a ficha técnica para o que muda na vida do cliente.",
            texto: `Característica é o que o produto TEM. Benefício é o que ele FAZ PELO CLIENTE. O cliente compra benefício.

Use a ponte "o que significa que":
• "Bateria de 5.000 mAh" → o que significa que → "você sai de manhã e chega em casa com bateria sobrando."
• "Tecido com elastano" → o que significa que → "não aperta quando você senta o dia inteiro."

Ligue o benefício ao que o cliente disse na descoberta. Se ele contou que trabalha na rua, o benefício da bateria vale ouro. Se ele não falou disso, é só mais um número.

Três benefícios bem escolhidos convencem mais que dez características.

NA PRÁTICA
Pegue os 3 produtos que você mais vende. Para cada um, escreva 3 características e transforme cada uma em benefício com a ponte "o que significa que".`,
          },
          {
            titulo: "Demonstração que vende",
            resumo: "Coloque o produto na mão do cliente e deixe ele sentir o benefício.",
            texto: `Quem segura o produto se imagina com ele. Por isso a demonstração vale mais que qualquer explicação.

Como fazer:
• Entregue o produto na mão do cliente o quanto antes.
• Mostre UM benefício por vez, ligado à necessidade dele: "Você disse que tira muita foto à noite. Aponta para aquele canto escuro e vê a diferença."
• Faça perguntas de confirmação: "Faz diferença para você?" Cada "sim" aproxima do fechamento.
• Mostre no máximo 2 ou 3 opções. Opção demais gera dúvida e adia a compra.

Erro comum: demonstrar tudo o que o produto faz. Mostre o que importa para ESTE cliente.

NA PRÁTICA
Hoje, em toda demonstração, coloque o produto na mão do cliente nos primeiros 30 segundos e faça pelo menos uma pergunta de confirmação.`,
          },
        ],
        quiz: [
          { p: "\"Bateria de 5.000 mAh\" é…", a: ["Um benefício", "Uma característica", "Uma objeção"], c: 1 },
          { p: "Quantas opções mostrar ao cliente de cada vez?", a: ["Todas as do estoque", "Duas ou três", "Só uma, sempre"], c: 1 },
          { p: "Para que servem as perguntas de confirmação na demonstração?", a: ["Para ganhar tempo", "Para o cliente confirmar que o benefício importa para ele", "Para mudar de assunto"], c: 1 },
        ],
      },
      {
        nome: "Objeções e fechamento",
        aulas: [
          {
            titulo: "As objeções mais comuns do balcão",
            resumo: "Preço, \"vou pensar\", \"vou pesquisar\" e \"não é o momento\".",
            texto: `Objeção não é um "não". É uma dúvida que ainda não foi respondida. Use sempre a mesma sequência: OUVIR → CONCORDAR COM O SENTIMENTO → PERGUNTAR → RESPONDER.

"Está caro."
"Entendo, é um valor importante. Caro comparado a quê?" — descubra se é o orçamento ou a comparação com outro produto, e mostre o que está incluído (garantia, assistência, durabilidade).

"Vou pensar."
"Claro. Para eu te ajudar: ficou alguma dúvida sobre o produto ou é mais o valor?" — quase sempre existe uma dúvida específica escondida.

"Vou pesquisar."
"Faz sentido. O que vai pesar na sua comparação?" — e reforce o que só a sua loja oferece.

Nunca discuta com o cliente nem fale mal do concorrente.

NA PRÁTICA
Escreva a sua resposta para as 3 objeções que você mais ouve. Treine em voz alta com um colega.`,
          },
          {
            titulo: "Fechamento e venda adicional",
            resumo: "Como pedir a venda com naturalidade e oferecer o complemento certo.",
            texto: `Muita venda se perde porque o vendedor não pede. Quando o cliente dá sinais de compra — pergunta de prazo, de pagamento, segura o produto de novo —, é hora de fechar.

Fechamentos simples:
• Por alternativa: "Prefere no cartão ou no Pix?"
• Por resumo: "Então ele resolve a bateria e a câmera que você queria. Vamos fechar?"

Venda adicional (complemento):
• Ofereça depois do "sim", nunca antes.
• Um item, ligado ao uso: "Para proteger a tela que você vai levar para a rua, esta película resolve."
• Aceite o "não" com leveza. A venda principal já está feita.

NA PRÁTICA
Em toda venda de hoje, ofereça um complemento depois do "sim". No fim do dia, conte em quantas vendas o cliente levou o complemento.`,
          },
        ],
        quiz: [
          { p: "Qual a sequência para responder uma objeção?", a: ["Rebater, insistir, baixar o preço", "Ouvir, concordar com o sentimento, perguntar, responder", "Ignorar e seguir a apresentação"], c: 1 },
          { p: "Quando oferecer a venda adicional?", a: ["Antes de mostrar o produto", "Depois que o cliente disse sim à compra principal", "Só se o cliente pedir"], c: 1 },
          { p: "\"Prefere no cartão ou no Pix?\" é um exemplo de…", a: ["Fechamento por alternativa", "Objeção de preço", "Pergunta de descoberta"], c: 0 },
        ],
      },
      {
        nome: "Pós-venda que traz o cliente de volta",
        aulas: [
          {
            titulo: "Follow-up pelo WhatsApp",
            resumo: "Mensagens de pós-venda que geram recompra e indicação, sem parecer spam.",
            texto: `A venda não termina no caixa. Um bom pós-venda aumenta a chance de o cliente voltar e indicar a loja.

Roteiro simples (sempre com a autorização do cliente para falar pelo WhatsApp):
• 1 a 2 dias depois: "Oi, [nome]! Aqui é o [seu nome] da [loja]. Está tudo certo com o [produto]? Se tiver qualquer dúvida de uso, me chama."
• Cerca de 30 dias depois: uma dica útil de uso ou cuidado com o produto.
• Em datas importantes (aniversário, lançamento ligado ao que ele comprou): uma mensagem personalizada.

Regras:
• Mensagem curta, com o nome do cliente e o nome do produto.
• Uma mensagem por vez, sem correntes nem listas de transmissão impessoais.
• Respeite quem pedir para não receber mais mensagens.

NA PRÁTICA
Mande a mensagem de 1 a 2 dias para todos os clientes que compraram com você esta semana e autorizaram o contato.`,
          },
        ],
        quiz: [
          { p: "Quando enviar a primeira mensagem de pós-venda?", a: ["No mesmo minuto da compra", "1 a 2 dias depois da compra", "Só depois de 6 meses"], c: 1 },
          { p: "O que deixa a mensagem de pós-venda pessoal?", a: ["Usar o nome do cliente e do produto", "Mandar para uma lista grande", "Incluir várias promoções"], c: 0 },
          { p: "O que fazer se o cliente pedir para não receber mais mensagens?", a: ["Continuar, mas com menos frequência", "Respeitar e parar de enviar", "Mudar de número"], c: 1 },
        ],
      },
    ],
  },
  {
    curso: {
      slug: "ia-para-vendas",
      titulo: "IA para Vendas: ChatGPT e Claude no Comercial",
      subtitulo: "Use inteligência artificial para prospectar, atender e fazer follow-up em menos tempo.",
      categoria: "Inteligência artificial",
      descricao:
        "Um curso prático para vendedores, SDRs e gestores comerciais usarem assistentes de IA no dia a dia: escrever mensagens melhores, pesquisar clientes antes da reunião, preparar respostas para objeções e organizar o follow-up. Sem teoria: cada aula termina com um prompt pronto para copiar e adaptar.",
      paraQuem: [
        "Vendedores e SDRs que escrevem muitas mensagens por dia",
        "Gestores comerciais que querem padronizar o atendimento do time",
        "Donos de pequenas empresas que fazem a própria venda",
      ].join("\n"),
      aprendizados: [
        "Escrever pedidos para a IA que geram respostas úteis de primeira",
        "Pesquisar e preparar uma reunião de vendas em minutos",
        "Criar mensagens de prospecção e follow-up personalizadas",
        "Treinar respostas para objeções simulando o cliente",
        "Usar a IA sem expor dados de clientes (LGPD)",
      ].join("\n"),
      cargaHoraria: "Cerca de 1 hora, em aulas de 5 minutos",
      formato: "Online, no seu ritmo",
    },
    trilha: { slug: "ia-para-vendas", nome: "IA para Vendas", nivel: "N2", sigla: "IAV", corHex: "#A3FF4D" },
    modulos: [
      {
        nome: "Fundamentos: pedir bem para a IA",
        aulas: [
          {
            titulo: "O que a IA faz bem (e o que não faz)",
            resumo: "Onde o assistente de IA ajuda o vendedor e onde ele erra.",
            texto: `Assistentes como ChatGPT e Claude são ótimos para ESCREVER, RESUMIR, ORGANIZAR e SIMULAR. São fracos para garantir fatos.

A IA ajuda muito em:
• Rascunhar mensagens, e-mails e propostas.
• Resumir uma conversa longa ou um documento do cliente.
• Organizar ideias em tópicos, roteiros e checklists.
• Simular um cliente difícil para você treinar.

Cuidado com:
• Números, preços, prazos e informações técnicas: a IA pode inventar com total confiança. Sempre confira na fonte.
• Informações recentes: dependendo da ferramenta, ela pode não saber o que aconteceu ontem.
• Promessas em nome da empresa: quem responde pelo que é enviado ao cliente é você.

Regra prática: a IA faz o primeiro rascunho; você revisa e assina.

NA PRÁTICA
Peça para uma IA resumir em 5 tópicos a última conversa longa que você teve com um cliente (sem dados pessoais). Compare com o que você lembra.`,
          },
          {
            titulo: "O pedido em 4 partes",
            resumo: "Papel, contexto, tarefa e formato: o modelo para respostas úteis de primeira.",
            texto: `Pedido vago gera resposta genérica. Use as 4 partes:

1. PAPEL — quem a IA deve ser. "Você é um vendedor experiente de soluções para pequenas empresas."
2. CONTEXTO — o que ela precisa saber. "Meu cliente é dono de uma padaria, reclamou que perde pedidos no WhatsApp."
3. TAREFA — o que fazer, com verbo claro. "Escreva uma mensagem de follow-up depois da nossa reunião de ontem."
4. FORMATO — como entregar. "Até 4 linhas, tom amigável, termine com uma pergunta."

Depois, refine: "Deixe mais curto", "Tire o tom de vendedor", "Dê 3 versões diferentes".

PROMPT PRONTO
"Você é [papel]. Contexto: [situação do cliente, sem dados pessoais]. Tarefa: [o que fazer]. Formato: [tamanho, tom, estrutura]."

NA PRÁTICA
Reescreva o último pedido que você fez para uma IA usando as 4 partes e compare as duas respostas.`,
          },
        ],
        quiz: [
          { p: "Em qual tarefa a IA exige mais cuidado?", a: ["Rascunhar uma mensagem", "Informar preços, prazos e dados técnicos", "Organizar ideias em tópicos"], c: 1 },
          { p: "Quais são as 4 partes de um bom pedido para a IA?", a: ["Papel, contexto, tarefa e formato", "Nome, e-mail, telefone e empresa", "Pergunta, resposta, revisão e envio"], c: 0 },
          { p: "Quem é responsável pelo que é enviado ao cliente?", a: ["A ferramenta de IA", "O vendedor que revisou e enviou", "Ninguém"], c: 1 },
        ],
      },
      {
        nome: "Prospecção e preparação com IA",
        aulas: [
          {
            titulo: "Preparar uma reunião em 10 minutos",
            resumo: "Use a IA para montar perguntas, hipóteses de dor e roteiro da conversa.",
            texto: `Antes de uma reunião, junte o que é público sobre o cliente (site, redes sociais, notícias) e peça para a IA organizar.

PROMPT PRONTO
"Você é um consultor comercial. Vou me reunir com [tipo de empresa, segmento, porte]. Pelo que eles divulgam: [cole trechos do site ou redes]. Monte: 1) 3 hipóteses de problemas que nossa solução [descreva] pode resolver; 2) 5 perguntas abertas para confirmar essas hipóteses; 3) um roteiro de reunião de 30 minutos."

Use o resultado como ponto de partida:
• Confira se as hipóteses fazem sentido para o que você sabe do mercado.
• Escolha as 3 melhores perguntas e leve anotadas.
• Na reunião, ouça mais do que fala — a IA preparou você, não a conversa.

NA PRÁTICA
Use o prompt para a sua próxima reunião e anote, depois, quais perguntas abriram a melhor conversa.`,
          },
          {
            titulo: "Mensagens de prospecção que não parecem robô",
            resumo: "Personalize a abordagem em escala sem perder o tom humano.",
            texto: `Mensagem genérica é ignorada. A IA ajuda a personalizar, desde que você dê o motivo do contato.

Estrutura de uma boa primeira mensagem:
• Gancho específico: algo real sobre o cliente (uma inauguração, uma vaga aberta, um post recente).
• Problema provável, em uma frase.
• Pergunta leve, sem pedir reunião de cara.

PROMPT PRONTO
"Escreva 3 versões de uma primeira mensagem de WhatsApp para [cargo] de [tipo de empresa]. Gancho: [fato real e público]. Problema provável: [dor]. Até 3 linhas, tom de conversa, sem emojis, termine com uma pergunta simples. Não use frases de vendedor como 'oportunidade imperdível'."

Antes de enviar: leia em voz alta. Se soar como propaganda, reescreva.

NA PRÁTICA
Gere 3 versões para um cliente real, escolha uma, ajuste com as suas palavras e envie.`,
          },
        ],
        quiz: [
          { p: "Qual é o papel da IA na preparação da reunião?", a: ["Conduzir a reunião no seu lugar", "Organizar hipóteses, perguntas e roteiro para você revisar", "Fechar a venda"], c: 1 },
          { p: "O que torna uma mensagem de prospecção específica?", a: ["Um gancho real sobre o cliente", "Muitos emojis", "Pedir uma reunião logo na primeira linha"], c: 0 },
          { p: "O que fazer antes de enviar a mensagem gerada pela IA?", a: ["Enviar direto para ganhar tempo", "Ler em voz alta e ajustar com as suas palavras", "Mandar para todos os contatos ao mesmo tempo"], c: 1 },
        ],
      },
      {
        nome: "Atendimento, objeções e segurança",
        aulas: [
          {
            titulo: "Treinar objeções com a IA no papel do cliente",
            resumo: "Simule o cliente difícil e pratique antes da conversa real.",
            texto: `A IA é uma ótima parceira de treino: ela pode fazer o papel do cliente e avaliar suas respostas.

PROMPT PRONTO
"Vamos simular uma negociação. Você é [perfil do cliente], interessado em [produto], mas com a objeção '[ex.: está caro]'. Responda como esse cliente responderia, de forma realista. Depois de 5 trocas de mensagens, pare e me dê um feedback: o que eu fiz bem, o que poderia melhorar e uma resposta melhor para a objeção."

Dicas:
• Treine as objeções que você mais ouve.
• Peça para o "cliente" ser mais difícil a cada rodada.
• Guarde as melhores respostas num documento do time.

NA PRÁTICA
Faça uma simulação de 5 trocas com a objeção que você mais ouve e anote a melhor resposta que surgiu.`,
          },
          {
            titulo: "IA sem expor dados de clientes",
            resumo: "O que nunca colar numa ferramenta de IA e como trabalhar com dados anônimos.",
            texto: `Tudo o que você cola numa ferramenta de IA sai do computador da empresa. Pela LGPD, dados pessoais de clientes precisam de cuidado.

Nunca cole:
• CPF, RG, endereço, telefone ou e-mail de clientes.
• Dados de cartão, contas ou senhas.
• Contratos, propostas ou planilhas com informações confidenciais da empresa ou do cliente.

Como trabalhar com segurança:
• Troque nomes por papéis: "o cliente", "a empresa A".
• Descreva a situação em vez de colar a conversa inteira.
• Siga a política da sua empresa sobre quais ferramentas de IA estão liberadas.
• Na dúvida, pergunte ao gestor antes de colar.

NA PRÁTICA
Pegue um pedido que você já fez para uma IA e reescreva sem nenhum dado pessoal. Veja que a resposta continua útil.`,
          },
        ],
        quiz: [
          { p: "Para treinar objeções, a IA pode…", a: ["Fazer o papel do cliente e dar feedback", "Ligar para o cliente por você", "Garantir que o cliente vai comprar"], c: 0 },
          { p: "Qual destes dados NUNCA deve ser colado numa IA?", a: ["\"O cliente é uma padaria de bairro\"", "O CPF e o telefone do cliente", "\"A objeção foi preço\""], c: 1 },
          { p: "Como descrever o cliente com segurança para a IA?", a: ["Trocar nomes e dados por papéis, como 'o cliente'", "Colar a conversa inteira do WhatsApp", "Enviar a planilha de clientes"], c: 0 },
        ],
      },
    ],
  },
  {
    curso: {
      slug: "rotina-comercial-e-indicadores",
      titulo: "Gestão Comercial: Rotina, Metas e Indicadores",
      subtitulo: "Monte a rotina do time, acompanhe os números certos e dê feedback que melhora o resultado.",
      categoria: "Gestão e liderança",
      descricao:
        "Para líderes e gerentes que precisam transformar o esforço do time em resultado previsível: a rotina semanal de gestão, os indicadores que importam no comercial, como ler o funil e como dar feedback que muda comportamento.",
      paraQuem: [
        "Líderes de time e gerentes comerciais",
        "Donos de empresa que gerenciam os próprios vendedores",
        "Vendedores que estão se preparando para liderar",
      ].join("\n"),
      aprendizados: [
        "Montar a rotina semanal do time comercial",
        "Escolher e acompanhar os indicadores certos do funil",
        "Descobrir em que etapa o time está perdendo vendas",
        "Dar feedback específico que melhora o desempenho",
      ].join("\n"),
      cargaHoraria: "Cerca de 45 minutos, em aulas de 5 minutos",
      formato: "Online, no seu ritmo",
    },
    trilha: { slug: "gestao-comercial-rotina-metas-indicadores", nome: "Gestão Comercial: Rotina e Indicadores", nivel: "N4", sigla: "GCR", corHex: "#5BE09D" },
    modulos: [
      {
        nome: "Rotina e indicadores",
        aulas: [
          {
            titulo: "A rotina semanal do time comercial",
            resumo: "Os encontros curtos que mantêm o time no ritmo sem tomar o dia.",
            texto: `Resultado comercial vem de rotina, não de esforço heroico no fim do mês.

Uma rotina simples:
• Segunda, 15 minutos: meta da semana por vendedor e as 3 oportunidades mais importantes de cada um.
• Diário, 5 a 10 minutos em pé: o que cada um fez ontem, o que vai fazer hoje e o que está travando.
• Sexta, 20 minutos: números da semana contra a meta e um aprendizado do time.
• Mensal, individual: conversa de desenvolvimento com cada vendedor.

Regras:
• Começa e termina no horário.
• Números na mesa, não opiniões.
• Problema de uma pessoa se resolve depois, em conversa individual.

NA PRÁTICA
Desenhe a rotina do seu time para a próxima semana: dias, horários e o que será olhado em cada encontro.`,
          },
          {
            titulo: "Os indicadores que importam",
            resumo: "Atividade, conversão e resultado: o que medir em cada etapa do funil.",
            texto: `Olhar só o faturamento é olhar pelo retrovisor. Acompanhe três tipos de indicador:

1. ATIVIDADE (o que o vendedor controla): atendimentos, contatos feitos, propostas enviadas.
2. CONVERSÃO (a qualidade): de atendimentos para propostas, de propostas para vendas.
3. RESULTADO: vendas, ticket médio, margem.

Como usar:
• Se a atividade está baixa, o problema é rotina e disciplina.
• Se a atividade está boa mas a conversão está baixa, o problema é habilidade — treinamento e acompanhamento.
• Compare cada vendedor com ele mesmo ao longo do tempo, não só com os colegas.

Ticket médio = faturamento ÷ número de vendas. Taxa de conversão = vendas ÷ oportunidades.

NA PRÁTICA
Escolha 1 indicador de cada tipo para o seu time e anote o valor desta semana. Esse é o ponto de partida.`,
          },
        ],
        quiz: [
          { p: "Quantidade de atendimentos e propostas enviadas é um indicador de…", a: ["Atividade", "Resultado", "Margem"], c: 0 },
          { p: "Atividade alta e conversão baixa indicam principalmente…", a: ["Falta de rotina", "Necessidade de desenvolver habilidade", "Meta fácil demais"], c: 1 },
          { p: "Como se calcula o ticket médio?", a: ["Faturamento ÷ número de vendas", "Vendas ÷ oportunidades", "Meta ÷ dias úteis"], c: 0 },
        ],
      },
      {
        nome: "Feedback que melhora o resultado",
        aulas: [
          {
            titulo: "Feedback específico em 3 passos",
            resumo: "Fato, impacto e próximo passo: o modelo para corrigir e reconhecer.",
            texto: `Feedback vago ("precisa melhorar o atendimento") não muda nada. Use 3 passos:

1. FATO — o que você viu, sem julgamento. "No atendimento das 15h, você mostrou o preço antes de entender o que o cliente precisava."
2. IMPACTO — o efeito no resultado. "Ele comparou só pelo valor e saiu para pesquisar."
3. PRÓXIMO PASSO — o que fazer diferente, combinado com a pessoa. "No próximo, faça as 4 perguntas de descoberta antes de falar de preço. Combinado?"

Também vale para reconhecer: "Você ofereceu o complemento depois do sim (fato), o cliente levou a película (impacto). Continue fazendo isso em toda venda (próximo passo)."

Dê o feedback perto do momento e em particular quando for correção.

NA PRÁTICA
Dê hoje um feedback de reconhecimento usando os 3 passos para alguém do time.`,
          },
        ],
        quiz: [
          { p: "Quais são os 3 passos do feedback específico?", a: ["Fato, impacto e próximo passo", "Elogio, crítica e elogio", "Meta, cobrança e punição"], c: 0 },
          { p: "Quando dar um feedback de correção?", a: ["Na frente do time, para servir de exemplo", "Perto do momento e em particular", "Só na avaliação anual"], c: 1 },
          { p: "\"Precisa melhorar o atendimento\" é um feedback…", a: ["Específico", "Vago", "De reconhecimento"], c: 1 },
        ],
      },
    ],
  },
];

function slugificar(texto) {
  return texto
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Slug de aula é único no banco inteiro: prefixa com a sigla da trilha e garante unicidade. */
async function slugAulaLivre(db, base) {
  let slug = base, n = 1;
  while (await db.aula.findUnique({ where: { slug } })) { n += 1; slug = `${base}-${n}`; }
  return slug;
}

/** Cria um módulo com as aulas de leitura e a avaliação (quiz) no fim. */
async function criarModulo(db, trilhaId, sigla, mod, ordem) {
  const modulo = await db.modulo.create({
    data: { trilhaId, slug: slugificar(mod.nome), nome: mod.nome, ordem, status: "PUBLICADO" },
  });
  let ordemAula = 0;
  for (const aula of mod.aulas) {
    await db.aula.create({
      data: {
        moduloId: modulo.id,
        slug: await slugAulaLivre(db, `${sigla.toLowerCase()}-${slugificar(aula.titulo)}`),
        titulo: aula.titulo,
        resumo: aula.resumo,
        tipo: "TEXTO",
        conteudoMd: aula.texto,
        duracaoMin: 5,
        ordem: ordemAula++,
        xp: 10,
        status: "PUBLICADO",
        publicadoEm: new Date(),
      },
    });
  }
  if (mod.quiz?.length) {
    const aulaQuiz = await db.aula.create({
      data: {
        moduloId: modulo.id,
        slug: await slugAulaLivre(db, `${sigla.toLowerCase()}-avaliacao-${slugificar(mod.nome)}`),
        titulo: `Avaliação: ${mod.nome}`,
        resumo: `${mod.quiz.length} perguntas rápidas para fixar o módulo.`,
        tipo: "QUIZ",
        duracaoMin: 3,
        ordem: ordemAula++,
        xp: 20,
        status: "PUBLICADO",
        publicadoEm: new Date(),
      },
    });
    await db.quiz.create({
      data: {
        aulaId: aulaQuiz.id,
        notaMinima: 70,
        tentativasDia: 3,
        perguntas: {
          create: mod.quiz.map((q, ordemPergunta) => ({
            enunciado: q.p,
            ordem: ordemPergunta,
            alternativas: { create: q.a.map((texto, k) => ({ texto, correta: k === q.c })) },
          })),
        },
      },
    });
  }
}

export async function semearCursosModelo(db, empresaId) {
  let criados = 0;
  for (const modelo of [...MODELOS, ...TREINAMENTOS]) {
    const existente = await db.curso.findUnique({ where: { slug: modelo.curso.slug } });
    if (existente) continue; // nunca sobrescreve: o dono pode ter editado

    let trilha = await db.trilha.findUnique({ where: { empresaId_slug: { empresaId, slug: modelo.trilha.slug } } });
    if (!trilha) {
      trilha = await db.trilha.create({
        data: {
          empresaId,
          slug: modelo.trilha.slug,
          nome: modelo.trilha.nome,
          nivel: modelo.trilha.nivel,
          sigla: modelo.trilha.sigla,
          corHex: modelo.trilha.corHex,
          descricao: modelo.curso.subtitulo,
          ordem: 100 + criados,
          status: "RASCUNHO", // a trilha segura tudo: aluno não vê até publicar
        },
      });

      for (const [i, mod] of modelo.modulos.entries()) {
        await criarModulo(db, trilha.id, modelo.trilha.sigla, mod, i);
      }
    }

    await db.curso.create({
      data: {
        ...modelo.curso,
        status: "RASCUNHO", // só a equipe vê; preço e link de pagamento ficam com o dono
        trilhaId: trilha.id,
        ordem: criados,
      },
    });
    criados += 1;
  }

  // Módulos novos em treinamentos que já existiam: só entram se a trilha
  // ainda estiver em rascunho e o módulo ainda não existir.
  for (const comp of COMPLEMENTOS) {
    const trilha = await db.trilha.findUnique({ where: { empresaId_slug: { empresaId, slug: comp.trilhaSlug } } });
    if (!trilha || trilha.status !== "RASCUNHO") continue;
    let ordem = await db.modulo.count({ where: { trilhaId: trilha.id } });
    for (const mod of comp.modulos) {
      const jaTem = await db.modulo.findFirst({ where: { trilhaId: trilha.id, slug: slugificar(mod.nome) } });
      if (jaTem) continue;
      await criarModulo(db, trilha.id, comp.sigla, mod, ordem++);
      criados += 1;
    }
  }
  return criados;
}
