# Kyron Academy no padrão iOS + treinamentos (12/12/2026)

Pedido do Leandro: Academy imersiva e premium no padrão iOS, vitrine /cursos com
copy e design de produto, módulos de IA prontos e 5 treinamentos com conteúdo
para ele revisar com a linguagem dele. Tudo em rascunho até ele publicar no ERP.

## O que mudou

- `src/app/academy/academy-ios.css`: sistema visual iOS (fonte do sistema,
  escala de tipos do iOS, listas agrupadas, ícones coloridos como no Ajustes,
  vidro, anéis no estilo do Fitness), com as cores Vertex nos dois temas.
- Academy: barra lateral do iPadOS no computador, barra de abas flutuante no
  celular, tela Hoje com anéis (aprender, evoluir, constância) e semana, aba
  Mais, aula no estilo Livros (`ConteudoAula` transforma o texto da aula em
  subtítulos, listas e o quadro "Na prática"), quiz e Revisão no visual novo.
- Site: `/cursos` reescrita (app dentro de um iPhone, como funciona, temas das
  primeiras turmas com lista de espera enquanto nada está publicado, trilha de
  carreira N1→N6, empresas, FAQ) e `/cursos/[slug]` no mesmo desenho.
  Topo do site com vidro.
- ERP: menu com "azulejos" coloridos e letras de 14-15px.

## Treinamentos (prisma/seed-treinamentos.mjs)

Novos, em rascunho (trilha + curso sem preço):
1. Atendimento e Vendas pelo WhatsApp (4 módulos)
2. Inteligência Artificial na Prática para Empresas (6 módulos de IA)
3. IA na Advocacia com Segurança (4 módulos, com a Recomendação 001/2024 do CFOAB)

Já existentes: Vendedor de Loja que Converte, IA para Vendas e Gestão Comercial,
que ganha 2 módulos (Metas e previsão; Reunião semanal e one-on-one) se a trilha
ainda estiver em rascunho.

O seed é idempotente: não mexe em curso que já existe, nem em módulo que já
existe, nem em trilha publicada.

## Para revisar antes de publicar

- Linguagem de todas as aulas (o dono vai pôr a voz dele).
- Aulas de advocacia: conferir com a íntegra da Recomendação 001/2024 da OAB.
- Números do Panorama RD Station 2026 citados nas aulas de WhatsApp.
