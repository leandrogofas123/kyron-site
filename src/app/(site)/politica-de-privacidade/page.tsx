import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de privacidade | Kyron Company",
  description: "Como a Kyron Company trata os dados que você informa neste site, conforme a LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
  robots: { index: true, follow: true },
};

/** Texto em vigor desde 6/12/2026, o mesmo da versão anterior do site. Só o visual mudou. */
const SECOES: [string, string][] = [
  ["1. Quem somos", "A Kyron Company, inscrita no CNPJ 68.051.031/0001-05, com sede em Santa Cruz do Sul/RS, é a controladora dos dados pessoais coletados neste site. Para qualquer assunto sobre privacidade, fale com a gente pelo e-mail comercial@kyroncompany.com ou pelo WhatsApp (51) 98214-8520."],
  ["2. Quais dados coletamos", "Quando você preenche o formulário de demonstração, coletamos nome, empresa, número de WhatsApp, a área que você quer organizar e, quando informado, o tamanho da equipe comercial. Ao navegar, o servidor registra dados técnicos de acesso, como endereço IP, navegador, data e hora. Este site não usa cookies de publicidade nem ferramentas de rastreamento de terceiros."],
  ["3. Para que usamos", "Usamos os dados do formulário para responder ao seu pedido de demonstração ou proposta e para manter o histórico do nosso contato comercial. Os registros técnicos servem à segurança e ao funcionamento do site."],
  ["4. Base legal", "O tratamento dos dados do formulário se baseia no seu consentimento, dado ao marcar a autorização antes do envio (art. 7º, I, da LGPD). Os registros técnicos de acesso são mantidos para cumprir obrigação legal prevista no Marco Civil da Internet."],
  ["5. Com quem compartilhamos", "Ao enviar o formulário, os dados seguem para a Kyron por meio do WhatsApp, serviço da Meta, sujeito também à política de privacidade do WhatsApp. O site é hospedado na Railway, e as fontes tipográficas são carregadas do Google Fonts, que recebe o endereço IP do visitante. Alguns desses fornecedores podem armazenar dados fora do Brasil, nas condições do art. 33 da LGPD. Não vendemos nem cedemos dados pessoais."],
  ["6. Por quanto tempo guardamos", "Guardamos os dados do formulário enquanto houver relação comercial ou por até 24 meses após o último contato, o que vier por último, ou até você revogar o consentimento."],
  ["7. Seus direitos", "Você pode pedir a qualquer momento: confirmação de que tratamos seus dados, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre com quem compartilhamos e revogação do consentimento (art. 18 da LGPD). Basta escrever para comercial@kyroncompany.com."],
  ["8. Segurança", "O site funciona com conexão criptografada (HTTPS) e o acesso aos dados recebidos é restrito a quem atende o seu pedido."],
  ["9. Alterações", "Esta política pode ser atualizada. A data da versão em vigor fica sempre no topo desta página."],
];

export default function PoliticaDePrivacidade() {
  return (
    <section className="pz-hero">
      <div className="pz-wrap">
        <p className="pz-kicker">Privacidade e LGPD</p>
        <h1 className="pz-h1 pz-h1-pagina">Política de privacidade.</h1>
        <p className="pz-lede">Como a Kyron Company trata os dados que você informa neste site. Versão em vigor desde 6 de dezembro de 2026.</p>
        <div className="pz-doc" style={{ marginTop: 48 }}>
          {SECOES.map(([t, p]) => (
            <section key={t}>
              <h2>{t}</h2>
              <p>{p}</p>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
