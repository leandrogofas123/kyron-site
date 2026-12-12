// Treinamentos completos da Kyron Academy (dez/2026), em RASCUNHO.
//
// Mesmo formato dos modelos de seed-cursos.mjs: cada treinamento vira uma
// trilha em rascunho (aluno não vê) + um curso da vitrine em rascunho, sem
// preço e sem link de pagamento. O dono revisa a linguagem e publica no ERP.
//
// Referências usadas para estruturar o conteúdo (consultadas em 12/12/2026):
// - Panorama RD Station 2026, Conversacional e WhatsApp (uso do WhatsApp em
//   vendas, CRM, API oficial).
// - Recomendação nº 001/2024 do Conselho Federal da OAB sobre IA generativa
//   na prática jurídica, aprovada em 11/11/2024 (legislação, confidencialidade,
//   prática ética, comunicação ao cliente com consentimento por escrito).
// - Formato de microaprendizagem com revisão espaçada (aulas de ~5 min e
//   perguntas que voltam na Revisão do dia).

export const TREINAMENTOS = [
  // ───────────────────────────── 1. WhatsApp ─────────────────────────────
  {
    curso: {
      slug: "atendimento-e-vendas-pelo-whatsapp",
      titulo: "Atendimento e Vendas pelo WhatsApp",
      subtitulo: "Responda rápido, conduza a conversa até o fechamento e organize tudo num CRM.",
      categoria: "Vendas",
      descricao:
        "O WhatsApp virou o balcão da maioria das empresas, mas quase metade dos times ainda atende cada um do seu jeito. Neste treinamento o time aprende um padrão: primeira resposta que segura o cliente, roteiro de conversa que leva ao fechamento, follow-up sem ser chato e organização das conversas num CRM para nenhum cliente ficar esquecido.",
      paraQuem: [
        "Vendedores e atendentes que vendem pelo WhatsApp",
        "Donos de pequenas empresas que atendem pelo próprio celular",
        "Gestores que querem um padrão de atendimento e números para acompanhar",
      ].join("\n"),
      aprendizados: [
        "Responder o primeiro contato de um jeito que o cliente continua a conversa",
        "Conduzir a conversa com perguntas até a proposta",
        "Mandar áudio, foto e orçamento na hora certa",
        "Fazer follow-up em 3 toques sem incomodar",
        "Organizar conversas por etapa num CRM e não perder nenhum cliente",
        "Respeitar as regras do WhatsApp e da LGPD nas mensagens em massa",
      ].join("\n"),
      cargaHoraria: "Cerca de 1 hora, em aulas de 5 minutos",
      formato: "Online, no seu ritmo",
    },
    trilha: { slug: "atendimento-e-vendas-pelo-whatsapp", nome: "Atendimento e Vendas pelo WhatsApp", nivel: "N2", sigla: "AVW", corHex: "#34C759" },
    modulos: [
      {
        nome: "A primeira resposta",
        aulas: [
          {
            titulo: "Quem responde primeiro sai na frente",
            resumo: "Por que os primeiros minutos decidem a venda e como não perder o cliente na espera.",
            texto: `Quem manda mensagem para uma empresa quase sempre mandou para outras duas ou três ao mesmo tempo. Na prática, a primeira empresa que responde bem costuma ficar com a conversa.

No Panorama RD Station 2026, 75% dos profissionais de vendas apontaram o WhatsApp como o canal com melhor resultado no primeiro contato com um cliente. O canal é rápido. O que atrasa é o atendimento.

O QUE FAZER
• Defina um tempo máximo de primeira resposta para o horário comercial. Uma boa meta para começar: 5 minutos.
• Fora do horário, deixe a mensagem de ausência dizendo quando a pessoa será atendida. "Amanhã às 8h a gente te responde" segura mais do que silêncio.
• Responda primeiro, pesquise depois. Um "Oi, Maria! Já vou ver isso para você" ganha tempo para você buscar preço e estoque.

O QUE EVITAR
• Deixar a mensagem lida e sem resposta. O cliente vê os dois tiques azuis e entende que foi ignorado.
• Responder só com o preço. Preço solto vira comparação com o concorrente.

NA PRÁTICA
Hoje, cronometre suas 5 primeiras respostas a clientes novos. Anote o tempo de cada uma e veja qual foi a mais lenta e por quê.`,
          },
          {
            titulo: "A mensagem que abre a conversa",
            resumo: "Um modelo de primeira resposta que acolhe, mostra que você é gente e faz uma pergunta.",
            texto: `A primeira resposta tem três partes: cumprimento com o nome, quem está falando e uma pergunta que faz o cliente contar o que precisa.

MODELO
"Oi, Carlos! Aqui é a Ana, da Loja Exemplo. Vi que você perguntou sobre o tênis de corrida. Você vai usar mais para treino na rua ou na esteira?"

Por que funciona:
• O nome do cliente mostra que é uma conversa, não um robô.
• O seu nome cria responsabilidade: o cliente sabe com quem está falando e volta a procurar você.
• A pergunta no final pede uma resposta. Sem pergunta, a conversa para.

Sobre mensagens prontas: use as respostas rápidas do WhatsApp Business para ganhar tempo, mas troque sempre o nome e um detalhe do pedido do cliente. Mensagem copiada igual para todos é percebida na hora.

Sobre áudio: pergunte antes. "Posso te mandar um áudio rápido explicando?" Muita gente não pode ouvir naquele momento, e um áudio de 3 minutos sem aviso costuma ficar para depois.

NA PRÁTICA
Escreva a sua primeira resposta padrão com as três partes e salve como resposta rápida no WhatsApp Business.`,
          },
        ],
        quiz: [
          { p: "Qual é a melhor atitude quando o cliente manda a primeira mensagem e você ainda precisa buscar o preço?", a: ["Responder logo dizendo que já vai ver e depois mandar a informação", "Esperar ter o preço para responder tudo de uma vez", "Mandar só o preço quando tiver"], c: 0 },
          { p: "Quais são as três partes de uma boa primeira resposta?", a: ["Cumprimento com o nome, quem está falando e uma pergunta", "Preço, prazo e forma de pagamento", "Catálogo, link do site e horário de funcionamento"], c: 0 },
          { p: "Antes de mandar um áudio longo, o ideal é:", a: ["Perguntar se o cliente pode ouvir", "Mandar sem avisar, porque é mais rápido", "Mandar vários áudios curtos seguidos"], c: 0 },
        ],
      },
      {
        nome: "A conversa que vende",
        aulas: [
          {
            titulo: "Perguntas antes do orçamento",
            resumo: "Como descobrir o que o cliente precisa pelo chat, sem parecer um questionário.",
            texto: `No balcão, você vê o cliente. No WhatsApp, só tem o que ele escreve. Por isso as perguntas valem ainda mais.

Faça no máximo uma pergunta por mensagem e espere a resposta. Três perguntas de uma vez viram um formulário, e o cliente responde só a primeira.

A SEQUÊNCIA QUE FUNCIONA
1. USO — "Para que você vai usar?"
2. SITUAÇÃO ATUAL — "O que você usa hoje? O que não está funcionando?"
3. PRIORIDADE — "O que é mais importante para você: durabilidade, preço ou prazo?"
4. PRAZO — "Para quando você precisa?"

Depois das respostas, resuma em uma mensagem: "Então você precisa de um modelo para usar todo dia na obra, que aguente chuva, até sexta. Certo?" O "certo" faz o cliente confirmar, e a proposta que vem depois parece feita para ele.

Quando o cliente pede só o preço: dê o preço e faça uma pergunta junto. "O modelo X sai por R$ 189. Para te indicar o melhor, você vai usar mais em casa ou no trabalho?"

NA PRÁTICA
Pegue as últimas 3 conversas que não fecharam. Veja quantas perguntas você fez antes de mandar o preço.`,
          },
          {
            titulo: "Orçamento, objeção e fechamento",
            resumo: "Como mandar a proposta, responder ao \"vou pensar\" e pedir o fechamento por mensagem.",
            texto: `ORÇAMENTO
Mande a proposta em uma mensagem curta, com o que foi combinado na conversa, e não num PDF sem explicação:
• O que é: o produto ou serviço, com a característica que o cliente pediu.
• Quanto custa e as formas de pagamento.
• Prazo de entrega ou de início.
• Próximo passo: "Posso reservar para você?"

Foto ou vídeo curto do produto ajuda mais do que descrição longa. Mostre o detalhe que o cliente disse que era importante.

OBJEÇÕES MAIS COMUNS
• "Está caro" — Pergunte em relação a quê. Muitas vezes é outro produto, não o mesmo. Mostre a diferença ou ofereça uma opção mais simples.
• "Vou pensar" — Pergunte o que falta para decidir: "Claro! Ficou alguma dúvida sobre o prazo ou o pagamento?" Quase sempre aparece a dúvida real.
• "Vou ver com meu marido / sócio" — Ofereça ajuda: "Quer que eu mande um resumo para você mostrar para ele?"

FECHAMENTO
Peça o fechamento com uma pergunta de escolha, não de sim ou não: "Prefere retirar na loja ou receber em casa?" Quem escolhe já decidiu comprar.

NA PRÁTICA
Reescreva o seu último orçamento no formato acima e compare com o que você mandou.`,
          },
        ],
        quiz: [
          { p: "Por que fazer uma pergunta por mensagem no WhatsApp?", a: ["Porque várias perguntas juntas viram formulário e o cliente responde só uma", "Porque o WhatsApp limita o tamanho da mensagem", "Porque assim a conversa demora mais"], c: 0 },
          { p: "Quando o cliente responde \"vou pensar\", o melhor caminho é:", a: ["Perguntar o que falta para ele decidir", "Dar um desconto na hora", "Encerrar a conversa e esperar ele voltar"], c: 0 },
          { p: "Qual destas é uma pergunta de fechamento por escolha?", a: ["Prefere retirar na loja ou receber em casa?", "Você vai querer?", "Posso ajudar em mais alguma coisa?"], c: 0 },
        ],
      },
      {
        nome: "Follow-up e organização",
        aulas: [
          {
            titulo: "Follow-up em 3 toques",
            resumo: "Quando e como voltar a falar com quem não respondeu, sem ser insistente.",
            texto: `A maioria das vendas que não fecha não foi perdida: foi esquecida. O cliente ficou de pensar, ninguém voltou a falar, e ele comprou de quem lembrou dele.

A REGRA DOS 3 TOQUES
1. No dia seguinte — Um lembrete útil: "Oi, Carlos! Separei a foto do modelo na cor que você perguntou. Quer que eu reserve?"
2. Três dias depois — Uma informação nova: chegou estoque, tem outra opção, o frete ficou mais barato.
3. Uma semana depois — A mensagem de encerramento: "Vou encerrar seu atendimento por aqui para não te incomodar. Se precisar, é só me chamar que eu continuo de onde paramos."

A terceira mensagem costuma ter muita resposta, porque tira a pressão e deixa a porta aberta.

O QUE NÃO FAZER
• Mandar "E aí, pensou?" sem nada novo.
• Mandar mensagem todo dia.
• Sumir sem a mensagem de encerramento: o cliente fica sem saber se ainda pode contar com você.

NA PRÁTICA
Separe hoje 5 clientes que ficaram de pensar nesta semana e mande o primeiro toque para cada um, com uma informação útil.`,
          },
          {
            titulo: "Organize as conversas num CRM",
            resumo: "Etiquetas, etapas e lembretes para nenhum cliente ficar perdido no meio das conversas.",
            texto: `Pelo Panorama RD Station 2026, 40% dos times guardam as informações dos clientes cada um do seu jeito e só 28% usam o WhatsApp ligado a um CRM. Quando o vendedor sai ou fica doente, as conversas dele somem junto.

O MÍNIMO QUE TODO TIME PRECISA
• Etapas iguais para todos. Exemplo: Novo contato, Em conversa, Orçamento enviado, Negociando, Ganho, Perdido.
• Uma etiqueta por conversa mostrando a etapa. No WhatsApp Business já dá para usar etiquetas coloridas.
• O próximo passo com data. Toda conversa aberta tem que ter um "o que fazer e quando".
• O motivo da perda. "Preço", "prazo", "comprou no concorrente", "sumiu". É com esse dado que o gestor descobre onde melhorar.

QUANDO PASSAR PARA UM CRM
Se o time tem mais de um vendedor, ou se você já esqueceu de responder alguém nesta semana, está na hora. Um CRM mostra todas as conversas por etapa, avisa os follow-ups do dia e dá os números para a reunião da semana.

NA PRÁTICA
Crie hoje as 6 etiquetas de etapa no seu WhatsApp Business e marque as 10 últimas conversas abertas.`,
          },
        ],
        quiz: [
          { p: "Qual é a função da terceira mensagem de follow-up?", a: ["Encerrar com educação e deixar a porta aberta", "Oferecer o maior desconto possível", "Cobrar uma resposta do cliente"], c: 0 },
          { p: "Por que registrar o motivo de cada venda perdida?", a: ["Para o gestor descobrir onde o time pode melhorar", "Para mandar mais mensagens a esse cliente", "Porque o WhatsApp exige"], c: 0 },
          { p: "Toda conversa aberta no CRM precisa ter:", a: ["Um próximo passo com data", "Um áudio do vendedor", "Um desconto aplicado"], c: 0 },
        ],
      },
      {
        nome: "Regras do jogo",
        aulas: [
          {
            titulo: "Lista de transmissão sem virar spam",
            resumo: "O que pode e o que não pode nas mensagens para muitos clientes ao mesmo tempo.",
            texto: `Mandar a mesma mensagem para muita gente parece barato, mas pode custar caro: o número pode ser bloqueado pelo WhatsApp e a empresa perde o canal de vendas.

AS REGRAS QUE PROTEGEM SEU NÚMERO
• Só mande para quem deu permissão. A lista de transmissão do WhatsApp só chega a quem salvou o seu número, e isso é um bom sinal de permissão.
• Diga como sair. "Se não quiser receber as novidades, é só responder SAIR." E respeite quem pedir.
• Mande pouco e com valor. Uma oferta por semana com algo útil funciona melhor do que três por dia.
• Para volumes grandes, use a API oficial do WhatsApp por um fornecedor homologado. Ferramentas não oficiais de disparo são a causa mais comum de bloqueio.

LGPD EM UMA FRASE
O telefone e o histórico de compras do cliente são dados pessoais. Use para o que o cliente espera (atendimento e ofertas da sua loja), guarde com segurança e nunca compartilhe a lista com outras empresas.

NA PRÁTICA
Revise a sua última mensagem em massa: ela dizia como sair da lista? Escreva a versão da próxima com essa frase.`,
          },
        ],
        quiz: [
          { p: "Qual é a causa mais comum de bloqueio de número em envios em massa?", a: ["Usar ferramentas não oficiais de disparo", "Mandar fotos dos produtos", "Responder rápido demais"], c: 0 },
          { p: "O que toda mensagem para lista deve ter?", a: ["Um jeito simples de a pessoa sair da lista", "Pelo menos três ofertas diferentes", "O telefone de outros clientes"], c: 0 },
        ],
      },
    ],
  },

  // ─────────────────────── 2. IA na prática (módulos de IA) ───────────────────────
  {
    curso: {
      slug: "inteligencia-artificial-na-pratica",
      titulo: "Inteligência Artificial na Prática para Empresas",
      subtitulo: "Do primeiro prompt à automação: use IA no atendimento, no marketing e na rotina do negócio.",
      categoria: "Inteligência artificial",
      descricao:
        "Um treinamento para quem quer tirar a IA da curiosidade e colocar no trabalho de todo dia. Em seis módulos curtos, o aluno entende o que a IA faz bem e onde ela erra, aprende a escrever pedidos que funcionam, aplica no atendimento, no marketing e em tarefas repetitivas, e termina sabendo usar com segurança e dentro da LGPD.",
      paraQuem: [
        "Donos e gestores de pequenas e médias empresas",
        "Times de atendimento, comercial, marketing e administrativo",
        "Quem já testou o ChatGPT ou o Claude e quer usar de verdade no trabalho",
      ].join("\n"),
      aprendizados: [
        "Entender o que a IA generativa faz bem e onde ela costuma errar",
        "Escrever pedidos com contexto, tarefa, formato e exemplo",
        "Usar IA para responder clientes e montar uma base de respostas",
        "Criar posts, roteiros e campanhas com a voz da sua marca",
        "Encontrar tarefas repetitivas que podem ser automatizadas",
        "Usar IA sem expor dados de clientes nem segredos da empresa",
      ].join("\n"),
      cargaHoraria: "Cerca de 1h30, em aulas de 5 minutos",
      formato: "Online, no seu ritmo",
    },
    trilha: { slug: "inteligencia-artificial-na-pratica", nome: "Inteligência Artificial na Prática", nivel: "N3", sigla: "IAP", corHex: "#5E5CE6" },
    modulos: [
      {
        nome: "Fundamentos da IA",
        aulas: [
          {
            titulo: "O que a IA generativa é (e o que não é)",
            resumo: "Uma explicação sem jargão de como esses assistentes funcionam e por que às vezes inventam.",
            texto: `Assistentes como ChatGPT, Claude e Gemini são modelos de linguagem: foram treinados com uma quantidade enorme de texto e aprenderam a prever qual a próxima palavra mais provável. Isso dá a eles uma habilidade impressionante para escrever, resumir, traduzir, organizar ideias e conversar.

O QUE ELES FAZEM MUITO BEM
• Primeira versão de textos: e-mails, posts, propostas, roteiros.
• Resumir documentos longos e destacar o que importa.
• Reescrever no tom certo: mais formal, mais curto, mais simpático.
• Organizar ideias soltas em listas, tabelas e planos.
• Simular conversas para treinar, como um cliente difícil.

ONDE ELES ERRAM
• Fatos e números. A IA pode inventar com total confiança um dado, uma lei ou uma fonte. Isso tem nome: alucinação.
• Informação recente, quando não tem acesso à internet.
• Contas complexas, se não usar uma ferramenta de cálculo.

A REGRA DE OURO
Use a IA como um assistente muito rápido e bem-intencionado, mas que acabou de chegar na empresa. Ele faz o rascunho. Você confere e assina.

NA PRÁTICA
Peça para uma IA resumir um documento que você já conhece bem. Marque o que ela acertou e o que ela inventou ou deixou de fora.`,
          },
          {
            titulo: "Onde a IA ajuda no seu negócio",
            resumo: "Um mapa simples para encontrar as primeiras tarefas para entregar à IA.",
            texto: `O melhor lugar para começar não é o projeto mais ambicioso. É a tarefa chata que se repete toda semana.

O MAPA DAS 4 PERGUNTAS
Para cada tarefa da sua rotina, pergunte:
1. Envolve escrever, ler ou organizar texto?
2. Se repete pelo menos uma vez por semana?
3. Um erro pequeno pode ser corrigido antes de chegar ao cliente?
4. Dá para explicar a tarefa em poucas linhas para alguém novo?

Quatro "sim" é uma ótima candidata.

EXEMPLOS QUE COSTUMAM DAR CERTO
• Atendimento: rascunho de respostas para as dúvidas mais comuns.
• Comercial: mensagens de follow-up e resumo de reuniões.
• Marketing: ideias de posts e legendas para a semana.
• Administrativo: resumo de contratos, organização de planilhas, atas.
• RH: descrição de vagas e roteiro de entrevista.

EXEMPLOS PARA TER CUIDADO
• Decisões sobre pessoas (contratar, demitir, dar crédito) só com análise humana.
• Qualquer resposta com número, preço ou prazo precisa ser conferida.

NA PRÁTICA
Liste 10 tarefas da sua semana e passe cada uma pelas 4 perguntas. Escolha as 2 com mais "sim" para testar nos próximos módulos.`,
          },
        ],
        quiz: [
          { p: "O que é a \"alucinação\" de uma IA?", a: ["Quando ela inventa um fato ou fonte com aparência de verdade", "Quando ela demora para responder", "Quando ela se recusa a responder"], c: 0 },
          { p: "Qual destas tarefas é a melhor para começar a usar IA?", a: ["Rascunho de respostas para dúvidas comuns de clientes", "Decidir quem será demitido", "Aprovar crédito de clientes sozinha"], c: 0 },
          { p: "Qual é a regra de ouro no uso da IA?", a: ["Ela faz o rascunho, você confere e assina", "Ela decide e você executa", "O que ela escreve pode ir direto para o cliente"], c: 0 },
        ],
      },
      {
        nome: "Prompts que funcionam",
        aulas: [
          {
            titulo: "O método C.T.F.E.",
            resumo: "Contexto, tarefa, formato e exemplo: as quatro partes de um pedido que dá certo de primeira.",
            texto: `A diferença entre uma resposta genérica e uma resposta útil quase sempre está no pedido. Use quatro partes:

CONTEXTO — Quem você é, para quem é o texto e qual a situação.
TAREFA — O que você quer, com um verbo claro: escreva, resuma, compare, liste.
FORMATO — Como quer receber: tamanho, tom, lista, tabela, quantas opções.
EXEMPLO — Um modelo do que você considera bom, quando tiver.

PEDIDO FRACO
"Escreva um post sobre nossa promoção."

PEDIDO FORTE
"Sou dona de uma loja de calçados em Santa Cruz do Sul. Nosso público é de mulheres de 30 a 50 anos. Escreva 3 opções de legenda para o Instagram anunciando 20% de desconto em botas até sábado. Tom próximo e alegre, no máximo 4 linhas, com uma chamada para chamar no WhatsApp. Não use mais de 2 emojis."

DICAS QUE FAZEM DIFERENÇA
• Peça várias opções e escolha. É mais rápido do que pedir para refazer.
• Converse: "a segunda ficou boa, deixe mais curta" funciona muito bem.
• Diga o que não quer: "sem termos técnicos", "sem promessas de resultado".

PROMPT PRONTO
"[Contexto: quem sou e para quem é]. [Tarefa com verbo claro]. Formato: [tamanho, tom, estrutura]. Siga este exemplo de estilo: [cole um texto que você gosta]."`,
          },
          {
            titulo: "Pedidos avançados: papel, passos e revisão",
            resumo: "Três técnicas para respostas melhores em tarefas mais complexas.",
            texto: `Quando a tarefa é maior, três técnicas melhoram muito o resultado.

1. DÊ UM PAPEL
"Aja como um consultor comercial com experiência em varejo" muda o vocabulário e o tipo de conselho. Funciona melhor com detalhes: "que já treinou equipes de loja de shopping".

2. PEÇA EM PASSOS
Em vez de "monte um plano de marketing", divida: primeiro peça perguntas sobre o seu negócio, depois um diagnóstico, depois o plano. Cada passo você confere antes do próximo.

3. PEÇA PARA REVISAR
Depois da resposta, peça: "Revise o texto acima como um cliente desconfiado. O que não ficou claro? O que parece exagero?" A IA encontra pontos fracos no próprio texto.

UMA BIBLIOTECA DE PROMPTS
Quando um pedido funcionar bem, salve. Monte um documento com os prompts que o time usa: resposta a reclamação, legenda de oferta, resumo de reunião. Isso transforma o uso individual em padrão da empresa.

PROMPT PRONTO
"Antes de responder, me faça até 5 perguntas sobre o meu negócio que você precisa saber para fazer isso bem. Depois que eu responder, faça a tarefa."

NA PRÁTICA
Escolha uma das 2 tarefas que você mapeou no módulo anterior e escreva um prompt com as técnicas desta aula. Salve na sua biblioteca.`,
          },
        ],
        quiz: [
          { p: "O que significam as letras do método C.T.F.E.?", a: ["Contexto, tarefa, formato e exemplo", "Cliente, texto, foco e entrega", "Criar, testar, finalizar e enviar"], c: 0 },
          { p: "Qual pedido tende a gerar a resposta mais útil?", a: ["Um pedido com contexto, público, tamanho e tom definidos", "\"Escreva um post sobre a promoção\"", "Um pedido com uma palavra-chave só"], c: 0 },
          { p: "Para que serve pedir que a IA revise o próprio texto como um cliente desconfiado?", a: ["Para encontrar pontos fracos e exageros antes de usar o texto", "Para deixar o texto mais longo", "Para a IA aprender os dados da empresa"], c: 0 },
        ],
      },
      {
        nome: "IA no atendimento",
        aulas: [
          {
            titulo: "Base de respostas com IA",
            resumo: "Como transformar as dúvidas dos clientes num guia de respostas que o time inteiro usa.",
            texto: `As mesmas 20 perguntas respondem por boa parte do atendimento de qualquer empresa: horário, prazo, troca, formas de pagamento, entrega. Uma base de respostas bem escrita deixa o time mais rápido e mais consistente.

COMO MONTAR EM UMA TARDE
1. Junte as perguntas. Passe pelas últimas conversas de WhatsApp, e-mail e Instagram e copie as dúvidas que mais aparecem, sem os dados dos clientes.
2. Escreva as regras. Para cada dúvida, anote a resposta certa da empresa: prazo, política, valores.
3. Peça para a IA escrever. Entregue as regras e peça respostas curtas, simpáticas e no tom da marca.
4. Revise com quem atende. O time sabe o que o cliente realmente pergunta depois.
5. Salve como respostas rápidas no WhatsApp Business ou no seu sistema.

PROMPT PRONTO
"Você vai escrever respostas de atendimento para a [empresa]. Tom: [próximo, educado, direto]. Regras da empresa: [cole as regras]. Para cada pergunta abaixo, escreva uma resposta de até 3 linhas, terminando com uma pergunta que ajude o cliente a seguir. Perguntas: [lista]."

ATENÇÃO
A IA vai escrever bem, mas só sabe o que você contou. Se a regra de troca não estiver no pedido, ela pode inventar uma. Confira cada resposta contra a política real.`,
          },
          {
            titulo: "Reclamações e clientes irritados",
            resumo: "Use a IA para responder com calma e resolver, sem soar como robô.",
            texto: `Na hora de uma reclamação, o atendente costuma responder rápido demais ou na defensiva. A IA ajuda a ganhar a calma que falta, desde que você use do jeito certo.

A ESTRUTURA DE UMA BOA RESPOSTA
1. Reconheça o problema com as palavras do cliente.
2. Peça desculpas pelo transtorno, sem culpar ninguém.
3. Diga o que vai fazer e quando.
4. Ofereça um canal direto para acompanhar.

PROMPT PRONTO
"Um cliente mandou esta reclamação: [cole sem nome, telefone ou CPF]. Escreva uma resposta seguindo: reconhecer o problema, pedir desculpas sem culpar ninguém, dizer o que vamos fazer ([sua solução real]) e em quanto tempo ([prazo real]). Tom humano, até 5 linhas, sem frases prontas como 'lamentamos o ocorrido'."

O QUE NÃO DELEGAR
• A decisão de dar reembolso, desconto ou troca fora da política.
• Casos com risco de processo ou de exposição nas redes. Esses vão para o responsável.

TREINO COM IA
Peça: "Aja como um cliente irritado porque o pedido atrasou 5 dias. Eu vou responder como atendente. Depois de 4 mensagens, me dê uma nota de 0 a 10 e diga o que melhorar." É um ótimo treino para o time novo.

NA PRÁTICA
Use o prompt de treino com um colega e comparem as notas.`,
          },
        ],
        quiz: [
          { p: "Por que é preciso conferir cada resposta da base criada pela IA?", a: ["Porque ela pode inventar uma regra que não estava no pedido", "Porque a IA sempre escreve com erros de português", "Porque o WhatsApp exige revisão"], c: 0 },
          { p: "O que nunca deve ir no texto de uma reclamação colado na IA?", a: ["Nome, telefone e CPF do cliente", "A descrição do problema", "O prazo que a empresa vai cumprir"], c: 0 },
          { p: "Qual decisão não deve ser delegada para a IA?", a: ["Dar reembolso fora da política da empresa", "Escrever o rascunho de uma resposta", "Sugerir um tom mais calmo"], c: 0 },
        ],
      },
      {
        nome: "IA no marketing e conteúdo",
        aulas: [
          {
            titulo: "Calendário de conteúdo em 30 minutos",
            resumo: "Planeje um mês de posts com a voz da sua marca.",
            texto: `O que mais trava o marketing de uma pequena empresa não é falta de ideia, é falta de tempo para organizar. A IA resolve bem essa parte.

PASSO 1 — ENSINE A VOZ DA MARCA
Cole de 3 a 5 posts que você gostou de ter feito e peça: "Descreva o tom de voz destes textos em 5 características." Guarde essa descrição. Ela vai no começo de todo pedido de conteúdo.

PASSO 2 — DEFINA OS PILARES
Peça 4 temas fixos para o seu negócio. Para uma loja: produto em uso, bastidores, dica útil, prova social (cliente real, com autorização).

PASSO 3 — PEÇA O CALENDÁRIO
"Com estes pilares e este tom, monte um calendário de 12 posts para o próximo mês, 3 por semana. Para cada post: pilar, ideia em uma frase, formato (foto, carrossel ou vídeo curto) e chamada final."

PASSO 4 — ESCREVA E AJUSTE
Peça as legendas uma semana de cada vez, revise e coloque o seu jeito. O último toque humano é o que faz o post parecer seu.

CUIDADOS
• Não publique depoimento, preço ou dado que a IA criou. Use só o que é real.
• Imagens geradas por IA de pessoas ou produtos que não existem podem confundir o cliente. Prefira fotos reais do seu produto.

NA PRÁTICA
Faça os passos 1 e 2 hoje e guarde num documento chamado "Voz da marca".`,
          },
          {
            titulo: "Roteiro de vídeo curto que prende",
            resumo: "Gancho, conteúdo e chamada: o formato de 30 segundos para Reels e Shorts.",
            texto: `Vídeo curto é o formato que mais alcança gente nova nas redes. Um roteiro simples resolve metade do trabalho.

A ESTRUTURA DE 30 SEGUNDOS
• Gancho (0 a 3 s): uma frase que faz a pessoa parar. "3 erros que fazem seu tênis durar metade do tempo."
• Conteúdo (3 a 25 s): entregue o que prometeu, em frases curtas, mostrando o produto ou a situação.
• Chamada (25 a 30 s): um próximo passo só. "Chama no WhatsApp que eu te ajudo a escolher."

PROMPT PRONTO
"Escreva 5 roteiros de vídeo de 30 segundos para [negócio], para [público]. Cada roteiro com: gancho de até 10 palavras, 3 a 5 frases curtas de conteúdo com indicação do que aparece na tela, e uma chamada final para o WhatsApp. Tom: [voz da marca]."

DICA
Peça 10 ganchos diferentes para o mesmo vídeo e teste os 2 melhores. O gancho é o que mais muda o resultado.

NA PRÁTICA
Grave um vídeo com o melhor roteiro que a IA gerou, usando só o celular, e publique esta semana.`,
          },
        ],
        quiz: [
          { p: "Qual é o primeiro passo para a IA escrever com a voz da sua marca?", a: ["Mostrar posts que você gostou e pedir que ela descreva o tom", "Pedir direto 30 posts para o mês", "Escolher as cores do Instagram"], c: 0 },
          { p: "O que não deve ser publicado mesmo que a IA tenha criado bem?", a: ["Depoimentos, preços ou dados que não são reais", "Ideias de posts", "Sugestões de horário de publicação"], c: 0 },
          { p: "Em um vídeo curto, para que serve o gancho?", a: ["Fazer a pessoa parar nos primeiros segundos", "Mostrar o logotipo da empresa", "Explicar a história da empresa"], c: 0 },
        ],
      },
      {
        nome: "Automação com IA",
        aulas: [
          {
            titulo: "Do trabalho manual ao fluxo automático",
            resumo: "Como descobrir o que automatizar e montar o primeiro fluxo sem programar.",
            texto: `Automação é quando uma tarefa acontece sozinha a partir de um gatilho. Com IA no meio, o fluxo também consegue ler, resumir e escrever.

A ANATOMIA DE UM FLUXO
• Gatilho: o que dispara. Ex.: chegou um formulário de orçamento no site.
• Ação com IA: o que a IA faz. Ex.: resume o pedido e classifica como urgente ou não.
• Ação final: o que acontece. Ex.: cria o contato no CRM e avisa o vendedor no WhatsApp.

EXEMPLOS PARA PEQUENAS EMPRESAS
• Resumo de cada reunião gravada enviado por e-mail para o time.
• Classificação de e-mails de clientes por assunto.
• Rascunho de resposta para cada avaliação nova no Google, para alguém aprovar.
• Relatório semanal de vendas escrito em linguagem simples a partir da planilha.

FERRAMENTAS
Ferramentas como n8n, Make e Zapier ligam um sistema a outro sem programação. Comece com um fluxo pequeno, que economize pelo menos 1 hora por semana.

REGRA DE SEGURANÇA
No começo, deixe um humano aprovando antes de qualquer coisa chegar ao cliente. Quando o fluxo acertar por algumas semanas, você decide o que pode ir direto.

NA PRÁTICA
Desenhe num papel o fluxo de uma das suas tarefas repetitivas: gatilho, ação com IA e ação final.`,
          },
          {
            titulo: "Agentes de IA: o que são e quando usar",
            resumo: "A diferença entre um chat, uma automação e um agente, e por onde começar com segurança.",
            texto: `Você vai ouvir muito a palavra "agente". Entenda a diferença:

• Chat: você pergunta, a IA responde. Você faz o resto.
• Automação: um caminho fixo que se repete sempre igual.
• Agente: a IA recebe um objetivo e decide os passos, usando ferramentas como e-mail, agenda ou sistema da empresa.

Um assistente que atende no WhatsApp, entende o pedido, consulta o estoque e agenda uma visita é um exemplo de agente.

QUANDO FAZ SENTIDO
• Muitas conversas parecidas por dia.
• Regras claras sobre o que o agente pode e não pode fazer.
• Um caminho fácil para passar para um humano.

O QUE DEFINIR ANTES
1. O objetivo: "tirar dúvidas e agendar visitas", não "vender tudo".
2. O que ele pode fazer sozinho e o que precisa de aprovação.
3. Quando ele chama uma pessoa: reclamação, negociação, dúvida fora do assunto.
4. Como você vai medir: conversas resolvidas, agendamentos, reclamações.

NA PRÁTICA
Escreva em 5 linhas a "descrição de cargo" de um agente para a sua empresa: objetivo, o que pode fazer, o que não pode, quando chamar alguém e como medir.`,
          },
        ],
        quiz: [
          { p: "Quais são as três partes de um fluxo automático?", a: ["Gatilho, ação com IA e ação final", "Prompt, resposta e cópia", "Cadastro, senha e login"], c: 0 },
          { p: "No começo de uma automação, o mais seguro é:", a: ["Ter uma pessoa aprovando antes de chegar ao cliente", "Deixar tudo ir direto para o cliente", "Automatizar todas as tarefas de uma vez"], c: 0 },
          { p: "O que diferencia um agente de uma automação comum?", a: ["O agente recebe um objetivo e decide os passos usando ferramentas", "O agente só responde perguntas", "O agente não usa inteligência artificial"], c: 0 },
        ],
      },
      {
        nome: "Segurança, LGPD e ética",
        aulas: [
          {
            titulo: "O que nunca colar numa IA",
            resumo: "Dados de clientes, segredos da empresa e as configurações que protegem você.",
            texto: `Tudo o que você cola numa IA sai da sua empresa e vai para o servidor de outra. Por isso existem limites claros.

NUNCA COLE
• CPF, RG, cartão, conta bancária ou senha de ninguém.
• Dados de saúde, de crianças ou outros dados sensíveis.
• Contratos e números que a empresa não divulgou.
• Listas de clientes com nome e telefone.

COMO FAZER NO LUGAR
• Troque os dados por marcadores: "[CLIENTE]", "[VALOR]". A IA trabalha igual.
• Resuma o caso com as suas palavras em vez de colar o documento inteiro.
• Use as versões para empresas das ferramentas, que costumam ter contrato de não uso dos dados para treino. Confira essa opção nas configurações e nos termos de quem você contratar.

A LGPD EM 3 PERGUNTAS
1. O cliente esperaria que o dado dele fosse usado assim?
2. Eu preciso mesmo desse dado para a tarefa?
3. Se ele perguntar, eu consigo explicar onde o dado foi parar?
Se alguma resposta for "não", não use.

UMA POLÍTICA DE UMA PÁGINA
Escreva as regras de uso de IA da sua empresa: quais ferramentas podem ser usadas, o que nunca pode ser colado e quem revisa o que vai para o cliente. Uma página resolve.

NA PRÁTICA
Escreva hoje a primeira versão da política de IA da sua empresa com esses três pontos.`,
          },
          {
            titulo: "Transparência e responsabilidade",
            resumo: "Quando avisar que usou IA, quem responde pelo erro e como manter a confiança do cliente.",
            texto: `A IA escreve, mas a responsabilidade continua sendo de quem envia. Se a resposta tiver um prazo errado ou uma promessa que a empresa não cumpre, o cliente cobra a empresa, não a ferramenta.

TRÊS COMPROMISSOS QUE MANTÊM A CONFIANÇA
1. Revisão humana em tudo que sai para o cliente com preço, prazo, política ou dado pessoal.
2. Transparência nos atendimentos automáticos: se o cliente está falando com um assistente virtual, diga logo no início e ofereça falar com uma pessoa.
3. Nada de enganar: não crie depoimentos, fotos de clientes ou avaliações falsas com IA.

E AS PESSOAS DO TIME?
A IA muda tarefas, não precisa tirar pessoas. As empresas que se dão bem usam o tempo economizado para atender melhor, vender mais e treinar o time. Envolva quem faz o trabalho na escolha do que automatizar: eles sabem onde está a dor.

CHECKLIST ANTES DE ENVIAR
• Conferi números, datas e nomes?
• Isso está de acordo com a nossa política?
• Eu assinaria esse texto com o meu nome?

NA PRÁTICA
Coloque o checklist acima como resposta rápida ou cole perto do computador de quem atende.`,
          },
        ],
        quiz: [
          { p: "Qual destas informações nunca deve ser colada numa IA pública?", a: ["CPF e telefone de clientes", "Um texto de post que você mesmo escreveu", "A descrição geral de uma tarefa"], c: 0 },
          { p: "Se a IA escreveu um prazo errado e ele foi enviado ao cliente, quem responde?", a: ["A empresa que enviou a mensagem", "A empresa que criou a IA", "Ninguém, porque foi a IA"], c: 0 },
          { p: "Num atendimento automático, o cliente deve:", a: ["Saber que fala com um assistente virtual e poder chamar uma pessoa", "Achar que fala sempre com uma pessoa", "Ser atendido só pela IA, sem opção"], c: 0 },
        ],
      },
    ],
  },

  // ─────────────────────── 3. IA na advocacia ───────────────────────
  {
    curso: {
      slug: "ia-na-advocacia-com-seguranca",
      titulo: "IA na Advocacia com Segurança",
      subtitulo: "Produtividade no escritório com inteligência artificial, sigilo e as recomendações da OAB.",
      categoria: "Inteligência artificial",
      descricao:
        "Para advogados e equipes de escritório que querem usar IA para ganhar tempo sem colocar em risco o sigilo do cliente nem a própria inscrição. O treinamento mostra onde a IA ajuda de verdade na rotina jurídica, como conferir tudo o que ela produz, o que diz a Recomendação 001/2024 do Conselho Federal da OAB e como atender e captar clientes dentro das regras.",
      paraQuem: [
        "Advogados autônomos e sócios de escritórios pequenos e médios",
        "Estagiários, assistentes e equipes administrativas de escritórios",
        "Departamentos jurídicos que estão começando a usar IA",
      ].join("\n"),
      aprendizados: [
        "Saber em que tarefas jurídicas a IA ajuda e onde ela é perigosa",
        "Conferir citações, jurisprudência e números antes de usar",
        "Proteger o sigilo profissional e os dados dos clientes",
        "Aplicar as quatro diretrizes da Recomendação 001/2024 da OAB",
        "Montar o termo de uso de IA com o consentimento do cliente",
        "Montar fluxos de triagem, atendimento e minutas com revisão",
              ].join("\n"),
      cargaHoraria: "Cerca de 1 hora, em aulas de 5 minutos",
      formato: "Online, no seu ritmo",
    },
    trilha: { slug: "ia-na-advocacia-com-seguranca", nome: "IA na Advocacia com Segurança", nivel: "N3", sigla: "IAA", corHex: "#64D2FF" },
    modulos: [
      {
        nome: "IA no escritório",
        aulas: [
          {
            titulo: "Onde a IA ajuda e onde ela é perigosa",
            resumo: "O mapa de tarefas jurídicas para entregar, revisar ou nunca delegar.",
            texto: `A IA generativa é muito boa com linguagem e muito ruim com certeza. Na advocacia, isso define tudo.

PODE AJUDAR MUITO (COM REVISÃO)
• Resumir peças, contratos e decisões longas.
• Organizar a linha do tempo dos fatos a partir de documentos.
• Primeira versão de e-mails, notificações e cláusulas padrão.
• Reescrever em linguagem simples para o cliente entender.
• Listar argumentos e contra-argumentos para você avaliar.

EXIGE MÁXIMO CUIDADO
• Jurisprudência e citações. A IA pode inventar um acórdão, um número de processo ou o trecho de uma lei com aparência perfeita. Já houve casos, no Brasil e fora dele, de petições protocoladas com decisões que não existiam.
• Prazos e cálculos. Sempre confira na fonte e no sistema do tribunal.

NUNCA DELEGAR
• A estratégia do caso e a decisão final sobre o que peticionar.
• A assinatura. A responsabilidade técnica é do advogado, sempre.

A REGRA DO ESCRITÓRIO
Tudo o que a IA produz é rascunho de estagiário: pode ser excelente, mas não sai do escritório sem a revisão de quem assina.

NA PRÁTICA
Liste as 5 tarefas que mais tomam tempo da sua semana e classifique cada uma: pode ajudar, exige cuidado ou nunca delegar.`,
          },
          {
            titulo: "Como conferir o que a IA escreveu",
            resumo: "Um roteiro de checagem em 5 passos antes de qualquer texto ir para o processo ou para o cliente.",
            texto: `Revisar texto de IA é diferente de revisar texto de pessoa. A IA erra com segurança: o erro vem bem escrito, no lugar certo, com cara de verdade.

ROTEIRO DE CHECAGEM
1. Toda citação de lei: abra o texto oficial e confira artigo, parágrafo e redação atual.
2. Toda jurisprudência: confira no site do tribunal pelo número. Se não encontrar, não use.
3. Todo número: valores, datas, prazos e cálculos refeitos por você ou pelo sistema.
4. Fatos do caso: compare com os documentos do cliente. A IA às vezes "completa" fatos que ninguém informou.
5. Tom e estratégia: o texto diz o que você quer dizer, com a firmeza certa?

PROMPT PRONTO
"Liste em uma tabela todas as afirmações de fato, citações de lei e referências a decisões que aparecem no texto abaixo, para eu conferir uma a uma. Não corrija nada, só liste. Texto: [cole o rascunho, sem dados do cliente]."

Esse pedido transforma a revisão em uma lista de verificação e reduz a chance de deixar passar uma citação inventada.

NA PRÁTICA
Pegue um texto que a IA escreveu para você e aplique os 5 passos. Anote quantos pontos precisaram de correção.`,
          },
        ],
        quiz: [
          { p: "Qual destas tarefas exige o maior cuidado ao usar IA?", a: ["Citar jurisprudência e números de processo", "Resumir um contrato longo", "Reescrever um e-mail em linguagem simples"], c: 0 },
          { p: "Se você não encontra no site do tribunal uma decisão citada pela IA, deve:", a: ["Não usar a citação", "Usar, porque a IA costuma acertar", "Trocar só o número do processo"], c: 0 },
          { p: "De quem é a responsabilidade por uma peça feita com ajuda de IA?", a: ["Do advogado que assina", "Da empresa que fez a IA", "Do estagiário que usou a ferramenta"], c: 0 },
        ],
      },
      {
        nome: "Sigilo e as recomendações da OAB",
        aulas: [
          {
            titulo: "A Recomendação 001/2024 da OAB",
            resumo: "O que o Conselho Federal aprovou em novembro de 2024 e o que isso muda na rotina.",
            texto: `Em 11 de novembro de 2024, o Conselho Federal da OAB aprovou a Recomendação nº 001/2024, sobre o uso de IA generativa na prática jurídica. Ela foi elaborada pelo Observatório Nacional de Cibersegurança, Inteligência Artificial e Proteção de Dados e se organiza em quatro diretrizes:

1. LEGISLAÇÃO APLICÁVEL — O uso de IA segue a LGPD, o Estatuto da Advocacia, o Código de Ética e Disciplina, o CPC e as regras de propriedade intelectual.
2. CONFIDENCIALIDADE E PRIVACIDADE — Não inserir dados que tornem o cliente identificável, verificar a segurança do fornecedor e se é possível impedir que os dados sejam usados para treinar o sistema. Chatbots precisam informar que são uma máquina e não podem fazer atividades privativas da advocacia.
3. PRÁTICA JURÍDICA ÉTICA — O julgamento profissional não pode ser feito pela IA sem supervisão humana. O advogado deve revisar integralmente tudo o que a IA gerar antes de levar ao processo, inclusive doutrina e jurisprudência. Sócios e gestores devem criar políticas e treinar a equipe.
4. COMUNICAÇÃO SOBRE O USO DE IA — Informar o cliente antes de começar a usar IA no caso dele, por escrito e em linguagem clara, com o consentimento expresso do cliente por assinatura.

O relator lembrou que recomendação não cria sanção nova, mas o Código de Ética continua valendo. Ou seja: um erro causado por IA é tratado como erro do profissional.

O documento prevê revisão periódica. Acompanhe as publicações da OAB, porque as regras sobre IA estão mudando rápido.

NA PRÁTICA
Leia a íntegra da recomendação no site da OAB e marque os pontos que o seu escritório ainda não cumpre.`,
          },
          {
            titulo: "Protegendo o sigilo do cliente",
            resumo: "Anonimização, escolha de ferramenta e uma política simples para o escritório.",
            texto: `O sigilo profissional não tem exceção para tecnologia. Antes de colar qualquer coisa numa IA, faça três perguntas: para onde esse texto vai, quem pode ler e se ele pode ser usado para treinar o modelo.

ANONIMIZE SEMPRE QUE PUDER
• Troque nomes por papéis: [AUTOR], [RÉU], [EMPRESA X].
• Tire CPF, CNPJ, endereço, número do processo e valores exatos quando não forem essenciais.
• Resuma os fatos com as suas palavras em vez de colar a petição inteira.

ESCOLHA A FERRAMENTA CERTA
• Versões gratuitas e pessoais costumam ter regras de uso de dados menos protetivas.
• Versões empresariais e soluções jurídicas especializadas costumam oferecer contrato de confidencialidade e opção de não usar seus dados para treino. Confira isso por escrito antes de contratar.

A POLÍTICA DE IA DO ESCRITÓRIO
Uma página com:
• Quais ferramentas estão liberadas.
• O que nunca pode ser colado (dados sensíveis, segredo de justiça, documentos sigilosos).
• Quem revisa o que vai para fora.
• Como o cliente é informado.

NA PRÁTICA
Pegue um caso real, escreva o resumo anonimizado que você mandaria para a IA e mostre para um colega: ele consegue identificar o cliente? Se sim, anonimize mais.`,
          },
        ],
        quiz: [
          { p: "Quais são as quatro diretrizes da Recomendação 001/2024 da OAB?", a: ["Legislação aplicável, confidencialidade e privacidade, prática ética e comunicação sobre o uso de IA", "Velocidade, custo, qualidade e marketing", "Publicidade, honorários, prazos e audiências"], c: 0 },
          { p: "Qual é a melhor forma de usar a IA num caso com dados do cliente?", a: ["Anonimizar, trocando nomes e números por marcadores", "Colar a petição inteira para ter mais contexto", "Usar a versão gratuita para não deixar registro"], c: 0 },
          { p: "Um erro causado por IA numa peça é tratado como:", a: ["Responsabilidade do profissional", "Culpa exclusiva da ferramenta", "Algo que não tem consequência"], c: 0 },
        ],
      },
      {
        nome: "Fluxos práticos no escritório",
        aulas: [
          {
            titulo: "Triagem e primeiro atendimento",
            resumo: "Como a IA ajuda a receber o cliente, organizar o relato e preparar a primeira reunião.",
            texto: `O primeiro contato com um potencial cliente costuma chegar bagunçado: áudios longos, fotos de documentos, várias perguntas de uma vez. A IA ajuda a organizar sem substituir a análise.

UM FLUXO SIMPLES
1. Formulário ou mensagem padrão de entrada com as perguntas básicas: área do problema, o que aconteceu, quando, quem está envolvido e quais documentos a pessoa tem.
2. A IA organiza o relato em uma ficha: fatos em ordem, documentos citados, dúvidas do cliente e informações que faltam.
3. O advogado lê a ficha e decide se atende, encaminha ou recusa.
4. A IA rascunha a resposta ao cliente, que o advogado revisa antes de enviar.

PROMPT PRONTO
"Organize o relato abaixo em uma ficha de triagem com: resumo em 3 linhas, linha do tempo dos fatos, documentos mencionados, perguntas que o cliente fez e informações que faltam para analisar o caso. Não dê opinião jurídica. Relato: [cole o relato anonimizado]."

CUIDADO NO ATENDIMENTO AUTOMÁTICO
A recomendação da OAB pede que chatbots informem que são uma máquina e não façam atividades privativas da advocacia. Se usar um assistente virtual no WhatsApp do escritório, ele se apresenta como assistente, não dá opinião jurídica e passa para um advogado sempre que a conversa sair da organização de informações.

NA PRÁTICA
Escreva as 5 perguntas de entrada do seu escritório e teste o prompt de triagem com um caso antigo anonimizado.`,
          },
          {
            titulo: "Minutas, pesquisa e linguagem simples",
            resumo: "Três usos que economizam horas por semana, com o jeito certo de pedir.",
            texto: `MINUTAS A PARTIR DO SEU MODELO
Em vez de pedir "escreva um contrato", entregue o seu modelo e peça adaptações: "Adapte a cláusula de rescisão deste modelo para um contrato de prestação de serviços de 12 meses, com aviso prévio de 30 dias." O resultado fica no padrão do escritório e o risco de invenção cai.

PESQUISA COMO PONTO DE PARTIDA
Use a IA para organizar o raciocínio, não como fonte:
• "Quais teses costumam ser discutidas em casos de [tema]? Liste os argumentos dos dois lados."
• Depois, pesquise cada tese nas bases oficiais e na jurisprudência dos tribunais.
Ferramentas jurídicas que citam a fonte com link ajudam, mas a conferência continua sendo sua.

LINGUAGEM SIMPLES PARA O CLIENTE
O cliente entende pouco do que lê no processo. A IA é ótima para traduzir:
"Explique esta decisão para um cliente sem formação jurídica, em até 8 linhas: o que foi decidido, o que isso significa para ele e quais são os próximos passos. Não use latim nem termos técnicos sem explicar."

Cliente que entende o próprio processo liga menos, confia mais e indica mais.

NA PRÁTICA
Escolha uma decisão recente de um cliente, peça a explicação em linguagem simples, revise e envie para ele.`,
          },
        ],
        quiz: [
          { p: "Na triagem com IA, qual é o papel do advogado?", a: ["Ler a ficha organizada e decidir se atende, encaminha ou recusa", "Nenhum, a IA decide sozinha", "Só assinar o contrato depois"], c: 0 },
          { p: "Qual é o jeito mais seguro de pedir uma minuta?", a: ["Entregar o modelo do escritório e pedir adaptações específicas", "Pedir um contrato completo do zero", "Copiar um modelo da internet sem revisar"], c: 0 },
          { p: "Na pesquisa jurídica, a IA deve ser usada como:", a: ["Ponto de partida para organizar teses, conferidas nas bases oficiais", "Fonte final de jurisprudência", "Substituta da pesquisa nos tribunais"], c: 0 },
        ],
      },
      {
        nome: "Atendimento e captação dentro das regras",
        aulas: [
          {
            titulo: "Marketing jurídico com IA, sem infração",
            resumo: "Conteúdo informativo, publicidade permitida e o que a IA não pode fazer pelo seu escritório.",
            texto: `A publicidade na advocacia segue regras próprias da OAB, que permitem o marketing de conteúdo informativo e proíbem a captação de clientela e a mercantilização da profissão. Usar IA não muda essas regras, mas facilita errar mais rápido.

O QUE A IA PODE AJUDAR A FAZER
• Artigos e posts informativos explicando direitos de forma geral.
• Roteiros de vídeos educativos sobre dúvidas frequentes.
• Revisão de textos para linguagem simples e acessível.

O QUE NÃO PODE IR AO AR
• Promessa de resultado ("ganhe sua causa", "100% de sucesso").
• Menção a valores de honorários como chamariz ou comparação com colegas.
• Abordagem direta oferecendo serviço a quem não pediu.
• Depoimentos ou casos inventados.

PROMPT PRONTO
"Escreva um post informativo para advogado sobre [tema], explicando o direito de forma geral, sem prometer resultado, sem citar valores e sem chamar o leitor para contratar. Termine convidando a pessoa a procurar orientação de um profissional de confiança."

NA PRÁTICA
Revise os seus últimos 5 posts com a lista acima. Se algum tiver promessa de resultado, reescreva com a ajuda do prompt.`,
          },
          {
            titulo: "O termo de uso de IA com o cliente",
            resumo: "Como informar o cliente e colher o consentimento por escrito, como pede a recomendação da OAB.",
            texto: `A quarta diretriz da Recomendação 001/2024 é a mais prática: antes de usar IA generativa no caso de um cliente, o advogado deve formalizar essa intenção por escrito e obter o consentimento expresso dele, por assinatura. Se o cliente não aceitar, a decisão deve ser respeitada e o trabalho segue por outros meios.

O QUE O DOCUMENTO PRECISA EXPLICAR
Em linguagem clara, sem juridiquês:
• Para que a IA será usada e quais os benefícios.
• As limitações e os riscos, como erros de precisão e exposição de dados.
• As medidas de segurança que o escritório adota.
• Que todo o trabalho tem revisão humana e que o cliente pode pedir para falar com uma pessoa a qualquer momento.

GUARDE O DOCUMENTO
O termo assinado fica arquivado até o fim da prestação do serviço, para consulta e auditoria.

COMO FALAR NA PRIMEIRA REUNIÃO
"A gente usa tecnologia para ganhar tempo nas tarefas repetitivas, e isso me deixa mais tempo para pensar na estratégia do seu caso. Tudo passa pela minha revisão. Está tudo explicado neste termo, e se preferir que a gente não use, tudo bem."

Bem explicado, o termo passa segurança: mostra um escritório organizado, que cuida dos dados do cliente.

NA PRÁTICA
Escreva a primeira versão do termo de uso de IA do seu escritório com os quatro pontos acima e peça para um colega revisar a linguagem.`,
          },
        ],
        quiz: [
          { p: "Qual destes conteúdos é adequado ao marketing jurídico?", a: ["Um post informativo explicando um direito de forma geral", "Um anúncio prometendo 100% de êxito", "Uma mensagem oferecendo serviço a quem não pediu"], c: 0 },
          { p: "Segundo a Recomendação 001/2024, antes de usar IA no caso de um cliente o advogado deve:", a: ["Informar por escrito e obter o consentimento expresso do cliente", "Apenas avisar verbalmente, se o cliente perguntar", "Nada, porque o uso de IA é interno"], c: 0 },
          { p: "Qual mensagem passa confiança ao cliente sobre o uso de IA?", a: ["Usamos tecnologia nas tarefas de apoio e tudo passa pela revisão do advogado", "A IA faz todo o trabalho do seu caso", "Não usamos nenhuma tecnologia"], c: 0 },
        ],
      },
    ],
  },
];

/**
 * Módulos extras para treinamentos-modelo que já existem no banco. Só são
 * adicionados se a trilha ainda estiver em RASCUNHO e o módulo ainda não
 * existir: nada publicado ou editado pelo dono é alterado.
 */
export const COMPLEMENTOS = [
  {
    trilhaSlug: "gestao-comercial-rotina-metas-indicadores",
    sigla: "GCR",
    modulos: [
      {
        nome: "Metas e previsão de vendas",
        aulas: [
          {
            titulo: "Meta que o time acredita",
            resumo: "Como quebrar a meta do mês em números de atividade que cada vendedor controla.",
            texto: `Meta que ninguém acredita vira número na parede. O time trabalha melhor quando enxerga o caminho até ela.

DE TRÁS PARA FRENTE
Comece pelo resultado e chegue na atividade do dia:
1. Meta do mês: R$ 100 mil.
2. Ticket médio: R$ 2 mil. Logo, 50 vendas.
3. Taxa de conversão de orçamento em venda: 25%. Logo, 200 orçamentos.
4. Taxa de conversa que vira orçamento: 50%. Logo, 400 conversas.
5. Em 22 dias úteis, cerca de 18 conversas por dia para o time.

Agora a meta tem um número diário que o vendedor controla: conversas e orçamentos.

TRÊS CUIDADOS
• Use os números reais do seu time dos últimos 3 meses, não o que você gostaria que fossem.
• Se a conta der uma atividade impossível, o problema está na meta ou na conversão. Melhor ajustar agora do que descobrir no dia 25.
• Acompanhe a atividade toda semana. O resultado do mês chega tarde demais para corrigir.

NA PRÁTICA
Faça a conta de trás para frente com a meta deste mês e os números reais do seu time.`,
          },
          {
            titulo: "Previsão de vendas sem achismo",
            resumo: "Como olhar o funil na metade do mês e saber se a meta vai bater.",
            texto: `Previsão de vendas é responder a uma pergunta simples: com o que está no funil hoje, quanto vamos vender até o fim do mês?

O MÉTODO DA PROBABILIDADE POR ETAPA
Dê uma chance de fechamento para cada etapa, usando o histórico do time. Exemplo:
• Em conversa: 10%
• Orçamento enviado: 25%
• Negociando: 60%

Multiplique o valor de cada negociação pela chance da etapa e some. Se você tem R$ 80 mil em orçamentos enviados e R$ 40 mil em negociação, a previsão é 80 × 0,25 + 40 × 0,6 = R$ 44 mil, além do que já foi vendido.

O QUE FAZER COM O NÚMERO
• Previsão abaixo da meta na metade do mês: hora de aumentar as conversas novas e cobrar os follow-ups.
• Muito valor parado na mesma etapa há mais de 15 dias: negociação esfriando. Revise uma por uma com o vendedor.

NA PRÁTICA
Calcule a previsão do seu funil hoje e compare com a meta.`,
          },
        ],
        quiz: [
          { p: "Para que serve quebrar a meta de trás para frente?", a: ["Para transformar o resultado do mês em atividades diárias que o vendedor controla", "Para aumentar a meta", "Para dividir a comissão"], c: 0 },
          { p: "Com R$ 80 mil em orçamentos (25%) e R$ 40 mil negociando (60%), a previsão é:", a: ["R$ 44 mil", "R$ 120 mil", "R$ 20 mil"], c: 0 },
          { p: "O que indica uma negociação parada há mais de 15 dias na mesma etapa?", a: ["Que ela está esfriando e precisa ser revisada", "Que ela já está ganha", "Que o cliente desistiu com certeza"], c: 0 },
        ],
      },
      {
        nome: "Reunião semanal e one-on-one",
        aulas: [
          {
            titulo: "A reunião comercial de 30 minutos",
            resumo: "Uma pauta fixa para a reunião da semana que o time não acha perda de tempo.",
            texto: `Reunião comercial ruim é aquela em que o gestor lê números que todo mundo já viu. A boa termina com cada vendedor sabendo o que fazer na semana.

PAUTA FIXA DE 30 MINUTOS
1. Números da semana (5 min): resultado, atividades e previsão, num painel que todos veem.
2. Uma vitória (5 min): alguém conta uma venda que deu certo e o que fez de diferente.
3. Um problema (10 min): a objeção ou a perda mais comum da semana. O time propõe a resposta.
4. Compromissos (10 min): cada vendedor diz as 2 ou 3 negociações que vai priorizar e o próximo passo de cada uma.

REGRAS
• Mesmo dia e horário toda semana.
• Começa e termina no horário.
• Bronca individual não é na reunião. É na conversa a dois.

NA PRÁTICA
Marque a próxima reunião com essa pauta e cronometre cada parte.`,
          },
          {
            titulo: "One-on-one que desenvolve o vendedor",
            resumo: "A conversa individual de 20 minutos que melhora o resultado de cada pessoa.",
            texto: `A reunião em grupo alinha o time. A conversa individual desenvolve cada pessoa.

20 MINUTOS A CADA 15 DIAS
1. Como você está? (3 min) Escute de verdade. Problema pessoal derruba resultado.
2. Números da pessoa (5 min): olhe as taxas de conversão dela, não só o total. Em que etapa ela perde mais?
3. Uma habilidade (8 min): escolha uma só para trabalhar. Ouça uma conversa dela, leia um atendimento no WhatsApp ou faça uma simulação.
4. Compromisso (4 min): o que ela vai fazer diferente até a próxima conversa.

O QUE O GESTOR FALA MENOS
Faça perguntas antes de dar a resposta: "O que você acha que aconteceu nessa venda?" O vendedor que encontra a resposta sozinho muda mais rápido.

Anote o compromisso e comece a próxima conversa por ele.

NA PRÁTICA
Agende os one-on-ones das próximas duas semanas com cada pessoa do time.`,
          },
        ],
        quiz: [
          { p: "Qual parte da reunião semanal mostra ao time o que fazer de diferente?", a: ["Compromissos com as negociações prioritárias e o próximo passo", "A leitura de todos os números do mês", "A bronca para quem não bateu a meta"], c: 0 },
          { p: "No one-on-one, quantas habilidades trabalhar por vez?", a: ["Uma só", "Todas que o vendedor precisa", "Nenhuma, só olhar números"], c: 0 },
          { p: "Onde deve ser feita a cobrança individual?", a: ["Na conversa a dois", "Na reunião com o time todo", "No grupo de WhatsApp"], c: 0 },
        ],
      },
    ],
  },
];

// As alternativas acima foram escritas com a certa em primeiro lugar, para
// facilitar a revisão. Aqui elas giram de posição (sempre do mesmo jeito,
// então rodar o seed de novo dá o mesmo resultado) para a certa não ser
// sempre a primeira.
function variarPosicaoDaCerta(modulos) {
  for (const mod of modulos) {
    (mod.quiz ?? []).forEach((q, j) => {
      const n = q.a.length;
      const k = (j + mod.nome.length) % n;
      q.a = [...q.a.slice(k), ...q.a.slice(0, k)];
      q.c = (q.c - k + n) % n;
    });
  }
}
for (const t of TREINAMENTOS) variarPosicaoDaCerta(t.modulos);
for (const c of COMPLEMENTOS) variarPosicaoDaCerta(c.modulos);
