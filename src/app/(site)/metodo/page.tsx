import type { Metadata } from "next";

import { Cabeca, Fecho, HeroPagina } from "@/components/site/premium/Blocos";
import { Vazamentos } from "@/components/site/premium/Interativos";

export const metadata: Metadata = {
  title: "Método | Kyron Company",
  description: "Começamos pelo processo comercial. O sistema vem depois. Diagnóstico, desenho do processo, construção por módulos, implantação e evolução.",
  alternates: { canonical: "/metodo" },
};

const FIO = [
  ["Site", "o cliente chega"],
  ["IA", "responde em segundos"],
  ["CRM", "vira lead com dono"],
  ["Proposta", "gerada do cadastro"],
  ["Pedido", "sem redigitar"],
  ["Gestão", "indicadores do mês"],
];

const ETAPAS = [
  ["Diagnóstico", "Entendemos como você vende hoje, quem atende, como a proposta sai e onde a informação se perde. Sai daqui a lista dos seus vazamentos, em ordem de custo."],
  ["Desenho do processo", "Funil, etapas, responsáveis, cadência de follow-up e indicadores. O desenho vem antes do software, porque sistema que automatiza processo errado só erra mais rápido."],
  ["Construção por módulos", "Começamos pelo módulo que resolve o problema mais caro. Você usa ele antes de o sistema inteiro ficar pronto, e já tem retorno enquanto o resto é construído."],
  ["Implantação e treinamento", "A equipe aprende na Kyron Academy e é acompanhada nas primeiras semanas. Sistema sem adesão da equipe vira custo, não ferramenta."],
  ["Evolução", "Novos módulos e ajustes conforme a operação cresce. Cada etapa foi planejada para conversar com a próxima, então ampliar não significa recomeçar."],
];

export default function Metodo() {
  return (
    <>
      <HeroPagina
        kicker="Método"
        titulo="Começamos pelo processo comercial. O sistema vem depois."
        lede="Primeiro desenhamos como a sua empresa deveria vender, depois construímos o que faz esse desenho rodar."
        origem="Abertura de Método"
      />

      <section className="pz-sec" style={{ paddingTop: 0 }}>
        <div className="pz-wrap">
          <Cabeca esquerda kicker="Onde o dinheiro vaza" titulo="Quatro vazamentos, quatro soluções." sub="Toque em cada cartão para ver como tapamos." />
          <Vazamentos detalhado />
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca kicker="O caminho do seu cliente" titulo="Um fio só, do primeiro contato ao fechamento do mês." sub="Cada etapa entrega dado pronto para a seguinte." />
          <ol className="pz-fio" data-revela="">
            {FIO.map(([b, s]) => <li key={b}><b>{b}</b><span>{s}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca kicker="Como funciona" titulo="Do diagnóstico à equipe vendendo com o sistema." />
          <div className="pz-etapas-caixa" data-revela="">
            <ol className="pz-etapas">
              {ETAPAS.map(([b, p]) => <li key={b} className="pz-etapa"><b>{b}</b><p>{p}</p></li>)}
            </ol>
            <span className="pz-fio-pulso" aria-hidden="true" />
          </div>
        </div>
      </section>

      <Fecho
        titulo="Comece pelo diagnóstico. É de graça e sem compromisso."
        sub="Você mostra como vende hoje e sai com a lista dos seus vazamentos, em ordem de custo."
        origem="Fecho de Método"
      />
    </>
  );
}
