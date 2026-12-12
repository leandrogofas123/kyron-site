"use client";

import { useId, useState } from "react";

import { registrarEvento } from "@/components/site/Analytics";

/**
 * Formulário de demonstração. Não grava nada no servidor: monta a mensagem e
 * abre o WhatsApp da Kyron, igual ao site anterior (a política de privacidade
 * descreve exatamente esse caminho). A autorização é obrigatória.
 */
export const PRIORIDADES = [
  "Atendimento e WhatsApp",
  "Funil de vendas e propostas",
  "Ordens de serviço e equipe de campo",
  "Gestão, estoque e financeiro",
  "Ainda não sei, quero um diagnóstico",
] as const;

const EQUIPES = ["1 a 3", "4 a 10", "11 a 30", "Mais de 30"] as const;

const ROTULOS: Record<string, string> = {
  nome: "Nome",
  empresa: "Empresa",
  whatsapp: "WhatsApp",
  prioridade: "Quero organizar",
  equipe: "Equipe comercial",
};

export function FormDemo({
  numero,
  prioridadeInicial,
  comEquipe = false,
  origem,
}: {
  numero: string;
  prioridadeInicial?: string;
  comEquipe?: boolean;
  origem?: string;
}) {
  const id = useId();
  const [link, setLink] = useState<string | null>(null);
  const contato = `https://wa.me/${numero}`;

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const linhas = ["Olá! Quero uma demonstração da Kyron."];
    for (const [chave, rotulo] of Object.entries(ROTULOS)) {
      const valor = String(dados.get(chave) ?? "").trim();
      if (valor) linhas.push(`${rotulo}: ${valor}`);
    }
    if (origem) linhas.push(`Vim pelo site (${origem}).`);
    const url = `${contato}?text=${encodeURIComponent(linhas.join("\n"))}`;
    registrarEvento("demo_solicitada", { origem: origem ?? "site", prioridade: String(dados.get("prioridade") ?? "") });
    window.open(url, "_blank", "noopener");
    setLink(url);
  }

  if (link) {
    return (
      <div className="pz-ok" role="status">
        <b>Abrimos o WhatsApp com a sua mensagem.</b>
        <p>É só tocar em enviar. Respondemos no mesmo dia útil.</p>
        <p style={{ marginTop: 14 }}><a className="pz-link" href={link} target="_blank" rel="noopener">Não abriu? Chamar no WhatsApp</a></p>
      </div>
    );
  }

  return (
    <form className="pz-form" onSubmit={enviar}>
      <div className="pz-campos">
        <label className="pz-campo" htmlFor={`${id}-nome`}>
          <span>Nome</span>
          <input id={`${id}-nome`} name="nome" autoComplete="name" placeholder="Seu nome" required />
        </label>
        <label className="pz-campo" htmlFor={`${id}-empresa`}>
          <span>Empresa</span>
          <input id={`${id}-empresa`} name="empresa" autoComplete="organization" placeholder="Nome da empresa" required />
        </label>
        <label className="pz-campo" htmlFor={`${id}-whats`}>
          <span>WhatsApp</span>
          <input id={`${id}-whats`} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="(51) 9 0000-0000" required />
        </label>
        <label className="pz-campo" htmlFor={`${id}-prio`}>
          <span>Começar por</span>
          <select id={`${id}-prio`} name="prioridade" required defaultValue={prioridadeInicial ?? ""}>
            <option value="" disabled>Escolha uma opção</option>
            {PRIORIDADES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        {comEquipe && (
          <label className="pz-campo" htmlFor={`${id}-equipe`}>
            <span>Equipe</span>
            <select id={`${id}-equipe`} name="equipe" defaultValue="">
              <option value="">Pessoas no comercial</option>
              {EQUIPES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
        )}
      </div>
      <label className="pz-consent">
        <input type="checkbox" name="lgpd" required />
        <span>Autorizo a Kyron a usar estes dados para contato sobre a demonstração, conforme a <a href="/politica-de-privacidade">Política de Privacidade</a>.</span>
      </label>
      <button type="submit" className="pz-btn pz-btn-primary">Solicitar demonstração</button>
      <p className="pz-note pz-center" style={{ margin: 0 }}>
        Prefere falar agora? <a className="pz-link" style={{ fontSize: 13 }} href={contato} target="_blank" rel="noopener">Chamar no WhatsApp</a>
      </p>
    </form>
  );
}
