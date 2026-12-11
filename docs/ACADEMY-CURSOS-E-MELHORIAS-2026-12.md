# Kyron Academy — melhorias e venda de cursos (dez/2026)

Rodada guiada pelo parecer do Conselho (Claude Doc enviado ao dono) e por
referências de plataformas de treinamento de varejo (Axonify, YOOBIC,
HubSpot Academy) e de páginas de venda de infoproduto (Hotmart).

## O que mudou para o aluno
- **Dia de estudo no fuso de São Paulo** (`regras-puras.ts`): sequência,
  conquista "3 aulas no dia", limite diário do quiz e revisão. Antes o
  servidor (UTC) virava o dia às 21h de Brasília.
- **Sequência honesta**: some quando quebra (antes mostrava "12 dias" para
  quem parou há uma semana) e o **congelamento mensal** finalmente existe
  (faltou 1 dia, 1x por mês, a sequência continua). Usa o campo
  `AlunoPerfil.congelaStreakAte` como "quando o congelamento foi usado".
- **Revisão do dia** (`/academy/revisao`): 3 perguntas de aulas já
  concluídas, sorteio estável por aluno e dia, gabarito na hora, 5 XP por
  acerto (+5 gabaritando), 1x por dia, conta para a sequência. Sem tabela
  nova (EventoXP tipo `revisao`, `refId` = acertos).
- **Início focado no aluno**: aulas concluídas, XP que falta para o próximo
  nível, sequência real e cartão da revisão — no lugar de contagens do
  catálogo.
- **Aula**: botão "Próxima aula"; o vídeo continua a contagem de onde parou
  e só conta tempo com a aba visível.
- **Correção crítica**: toda aula sem quiz dava erro 500 (função comum
  passada a componente cliente).
- **Legibilidade e contraste**: textos de 6–10px subiram para 11–13px; texto
  sobre o verde-limão passou a ser escuro (branco no #7cff00 era ~1,2:1).
- Aula publicada dentro de trilha/módulo em rascunho não aparece mais em
  Novidades, busca, revisão nem por link direto.
- Conquista "Trajetória Completa" (critério `trilhas-completas`) agora é
  concedida.

## O que mudou para o gestor (ERP)
- **Relatórios → Por aluno**: situação (em dia, 8+ dias, inativo 15+, nunca
  começou), progresso, XP, sequência e último estudo, quem precisa de
  atenção primeiro, com **planilha CSV** (separador `;`).
- Médias contam só alunos (papel CLIENTE aprovado), sem equipe e master.

## Venda de cursos
- Modelo `Curso` (aditivo). Vitrine pública em **`/cursos`** (menu
  **Academy** no topo do site, nas páginas estáticas e nas em Next) e página
  de venda em `/cursos/{slug}` com promessa, para quem, resultados,
  conteúdo (da trilha ligada), preço, garantia, FAQ e schema.org `Course`.
- Pagamento **engatilhado por link**: cada curso tem preço e
  `checkoutUrl` (https) da plataforma escolhida. O site não processa
  pagamento nem guarda chaves.
- Cadastro em **ERP → Kyron Academy → Cursos à venda**. Publicar exige preço
  + link, ou "Em breve" (aparece sem botão de compra).
- **3 modelos em rascunho** (`prisma/seed-cursos.mjs`, criados uma vez, nunca
  sobrescritos): Vendedor de Loja que Converte, IA para Vendas, Gestão
  Comercial. Cada um com trilha em rascunho, módulos e aulas prontos e uma
  avaliação por módulo.

### Para vender um curso
1. Crie o produto na plataforma de pagamento e copie o link do checkout.
2. No ERP, abra o curso, preencha preço e link e salve.
3. Revise a trilha ligada (conteúdo) e publique a trilha.
4. Clique em "Publicar na vitrine".
5. Depois de cada venda: o aluno cria a conta na Academy com o e-mail da
   compra e a equipe aprova em ERP → Alunos.

## Próximos passos (fora desta rodada)
- Matrícula por curso + webhook da plataforma de pagamento liberando a trilha
  automaticamente (hoje toda trilha publicada vale para todo aluno aprovado).
- Revisão adaptativa (voltar mais nas perguntas erradas) — precisa guardar
  resposta por pergunta.
- Lembrete automático para aluno parado (e-mail/WhatsApp).
- Ligar treinamento a vendas do ERP (ticket médio/conversão por vendedor).
