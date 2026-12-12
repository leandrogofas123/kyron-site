import type { Metadata } from "next";

import { Cabeca, Fecho, HeroPagina } from "@/components/site/premium/Blocos";
import { NUMEROS, ROTULO_STATUS, type StatusModulo } from "@/components/site/premium/dados";

export const metadata: Metadata = {
  title: "Por que a Kyron | Kyron Company",
  description: "Tecnologia que nasce da venda, não do código. Estruturamos operações comerciais e construímos os sistemas que fazem essa operação rodar.",
  alternates: { canonical: "/por-que-a-kyron" },
};

const FRENTES: { area: string; status: StatusModulo; nome: string; texto: string }[] = [
  { area: "CRM e ERP", status: "op", nome: "Núcleo de gestão Kyron", texto: "CRM, funil, propostas, pedidos e módulos de gestão numa base única, que serve de ponto de partida para cada cliente." },
  { area: "IA", status: "impl", nome: "Kyron Intelligence", texto: "Atendimento automático com IA em WhatsApp, Instagram e Facebook, com gestão de leads." },
  { area: "Campo", status: "proj", nome: "Módulo de serviço em campo", texto: "OS, PMOC, etiqueta QR por equipamento e execução pelo celular, desenhado para climatização e manutenção." },
  { area: "Educação", status: "op", nome: "Kyron Academy", texto: "Plataforma de treinamento com trilhas, níveis, XP, quiz e mapa de evolução de cada aluno." },
  { area: "Dados", status: "proj", nome: "Painéis de mercado e viabilidade", texto: "Métricas, dashboards e KPIs para decidir abertura de unidade e expansão." },
  { area: "Processo", status: "op", nome: "Estruturação comercial", texto: "Funil, roteiro de qualificação, modelo de proposta, cadência de follow-up e indicadores para equipes de venda." },
];

export default function PorQue() {
  return (
    <>
      <HeroPagina
        kicker="Por que a Kyron"
        titulo="Tecnologia que nasce da venda, não do código."
        lede="A Kyron Company é de Santa Cruz do Sul e atende todo o Brasil. Estruturamos operações comerciais e construímos os sistemas que fazem essa operação rodar, sem intermediário entre a conversa e a entrega."
        origem="Abertura de Por que a Kyron"
      />

      <section className="pz-sec" style={{ paddingTop: 0 }}>
        <div className="pz-wrap">
          <div className="pz-nums" data-revela="">
            {NUMEROS.map((n) => <div key={n.n} className="pz-num"><b>{n.n}</b><span>{n.t}</span></div>)}
          </div>
        </div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap"><div className="pz-duas" data-revela="">
          <article className="pz-cartao">
            <small>PILAR 01</small>
            <b>O processo é desenhado por quem vive de vender.</b>
            <p>Mais de 8 anos no comercial do varejo, da linha de frente à liderança de equipe, com formação em metodologia Dale Carnegie e Eneagrama. Isso define o funil, o roteiro de qualificação e os indicadores antes de qualquer tela.</p>
          </article>
          <article className="pz-cartao">
            <small>PILAR 02</small>
            <b>E construído por quem entende de sistema.</b>
            <p>12 anos em tecnologia e formação em Sistemas de Informação. Arquitetura, banco de dados, permissões e integrações pensados para a operação crescer sem precisar refazer o que já funciona.</p>
          </article>
        </div></div>
      </section>

      <section className="pz-sec">
        <div className="pz-wrap">
          <Cabeca esquerda kicker="Sem maquiagem" titulo="O que já está em operação, e o que está em projeto." />
          <div className="pz-tres" data-revela="">
            {FRENTES.map((f) => (
              <article key={f.nome} className="pz-cartao">
                <span className={`pz-status ${f.status}`}>{ROTULO_STATUS[f.status]}</span>
                <small>{f.area}</small>
                <b>{f.nome}</b>
                <p>{f.texto}</p>
              </article>
            ))}
          </div>
          <p className="pz-note" style={{ marginTop: 18 }}>Projetos de clientes entram nesta página assim que tivermos autorização por escrito para divulgar nome e resultado.</p>
        </div>
      </section>

      <Fecho titulo="Quer ver isso aplicado na sua operação?" sub="Online ou presencial em Santa Cruz do Sul." origem="Fecho de Por que a Kyron" />
    </>
  );
}
