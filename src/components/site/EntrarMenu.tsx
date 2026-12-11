"use client";

import { useEffect, useRef } from "react";

/**
 * Botão discreto "Entrar" do topo: o usuário escolhe ERP ou Academy.
 * O login master (ADMIN_MASTER) entra nos dois; cliente só na Academy.
 */
export function EntrarMenu() {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const fechar = (e: MouseEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current) ref.current.open = false;
    };
    document.addEventListener("click", fechar);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", fechar);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <details ref={ref} className="group relative">
      <summary className="flex h-9 cursor-pointer list-none items-center gap-1.5 rounded-full border border-[var(--kyron-hairline-strong)] px-3 text-[0.84rem] font-medium text-kyron-white/80 transition-colors hover:border-kyron-blue hover:text-kyron-white group-open:border-kyron-blue [&::-webkit-details-marker]:hidden">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <path d="M10 17l5-5-5-5" />
          <path d="M15 12H3" />
        </svg>
        Entrar
      </summary>
      <div className="absolute right-0 top-[calc(100%+0.5rem)] z-50 min-w-[15rem] rounded-2xl border border-[var(--kyron-hairline-strong)] bg-kyron-graphite p-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)]">
        <p className="px-2.5 pb-1.5 pt-1 text-[0.7rem] uppercase tracking-[0.12em] text-kyron-silver">
          Acessar com a sua conta
        </p>
        <a href="/erp/entrar" className="block rounded-xl px-3 py-2.5 text-kyron-white hover:bg-kyron-blue/12">
          <b className="block text-[0.95rem] font-semibold">Kyron ERP</b>
          <span className="block text-[0.8rem] text-kyron-silver">Gestão, pedidos e financeiro</span>
        </a>
        <a href="/academy/login" className="block rounded-xl px-3 py-2.5 text-kyron-white hover:bg-kyron-blue/12">
          <b className="block text-[0.95rem] font-semibold">Kyron Academy</b>
          <span className="block text-[0.8rem] text-kyron-silver">Trilhas e treinamentos</span>
        </a>
      </div>
    </details>
  );
}
