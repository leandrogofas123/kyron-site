import type { Metadata } from "next";

import { Cabeca, Fecho, HeroPagina } from "@/components/site/premium/Blocos";
import { DiaOperacao, ModulosEmAbas } from "@/components/site/premium/Interativos";

export const metadata: Metadata = {
  title: "Sistemas | Kyron Company",
  description: "Atendimento com IA, CRM e funil, serviço em campo, gestão e indicadores, e Kyron Academy. Cinco módulos que funcionam juntos.",
  alternates: { canonical: "/sistemas" },
};

const ESPECIFICACOES = [
  ["Atendimento com IA", "Resposta automática, triagem e qualificação em WhatsApp, Instagram e Facebook", "IA + CRM, Completo", "API oficial da Meta e número dedicado"],
  ["CRM e funil", "Etapas da sua venda, responsável, histórico, lembretes e metas", "Todos os planos", "Nada"],
  ["Propostas", "PDF com a sua marca, gerado a partir do cadastro do cliente", "Todos os planos", "Catálogo de serviços definido"],
  ["Pedidos", "Proposta aprovada vira pedido, sem redigitar nada", "Completo, Sob medida", "Nada"],
  ["Ordens de serviço", "App do técnico com checklist, foto, assinatura e horário", "Sob medida", "Celular com câmera para a equipe"],
  ["PMOC", "Plano anual e preventivas geradas automaticamente", "Sob medida", "Cadastro dos equipamentos do cliente"],
  ["Etiqueta QR", "Histórico por equipamento, lido pelo celular na visita", "Sob medida", "Impressão das etiquetas"],
  ["Estoque e compras", "Saldo, estoque mínimo e sugestão de reposição", "Completo, Sob medida", "Inventário inicial"],
  ["Financeiro", "Contas a receber e a pagar, comissões e fluxo de caixa", "Completo, Sob medida", "Nada"],
  ["Indicadores", "Vendas, margem, conversão por etapa e metas da equipe", "Todos os planos", "Nada"],
  ["Treinamento", "Trilhas por cargo, quiz, níveis e certificado na Academy", "Completo", "Nada"],
  ["Integrações", "Troca de dados com ERP, gateway de pagamento e planilhas", "Sob medida", "API ou exportação no sistema atual"],
];

export default function Sistemas() {
  return (
    <>
      <HeroPagina
        kicker="Sistemas"
        titulo="Cinco módulos. Um sistema só."
        lede="Cada módulo funciona sozinho e conversa com os outros. Você usa o primeiro antes de o sistema inteiro ficar pronto, e amplia quando a operação pedir, sem refazer nada."
        origem="Abertura de Sistemas"
        extra={<a className="pz-btn pz-btn-glass" href="/planos">Ver os planos</a>}
      />

      <section className="pz-sec" style={{ paddingTop: 0 }}>
        <div className="pz-wrap">
          <ModulosEmAbas />
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca
            esquerda
            kicker="Um dia na sua operação"
            titulo="Das 7h40 às 23h, com a Liz cuidando de cada etapa."
            sub="A Liz é a IA de atendimento da Kyron. Arraste para o lado e veja o que acontece enquanto a sua equipe vende."
          />
          <div data-revela=""><DiaOperacao /></div>
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca
            esquerda
            kicker="Especificações"
            titulo="O que cada módulo entrega, e do que ele depende."
            sub="Nenhum fornecedor sério promete integração antes de olhar o seu caso. Esta é a lista completa, com as condições na mesa desde o começo."
          />
          <div className="pz-tabela-caixa pz-scroll" data-revela="">
            <table className="pz-tabela">
              <thead><tr><th>Módulo</th><th>O que entrega</th><th>Disponível em</th><th>Depende de</th></tr></thead>
              <tbody>
                {ESPECIFICACOES.map((l) => (
                  <tr key={l[0]}>{l.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pz-note" style={{ marginTop: 14 }}>O que não estiver aqui entra como desenvolvimento, orçado à parte.</p>
        </div>
      </section>

      <Fecho
        titulo="Veja estes módulos com os dados da sua empresa."
        sub="Na demonstração a gente monta o cenário da sua operação, com as suas etapas de venda."
        origem="Fecho de Sistemas"
      />
    </>
  );
}
