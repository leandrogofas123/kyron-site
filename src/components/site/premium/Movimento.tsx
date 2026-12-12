"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Movimento do site num único ouvinte: entrada dos blocos ao rolar
 * ([data-revela] ganha [data-visto]) e o holofote que segue o cursor nas
 * células .pz-luz. Sem JavaScript, nada fica escondido (a classe pz-js só
 * entra aqui). Quem pediu menos movimento vê tudo pronto.
 */
export function Movimento() {
  const caminho = usePathname();

  useEffect(() => {
    const raiz = document.documentElement;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduzido) return;
    raiz.classList.add("pz-js");

    const io = new IntersectionObserver((itens) => itens.forEach((e) => {
      if (e.isIntersecting) { e.target.setAttribute("data-visto", ""); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -10% 0px" });
    const observar = () => document.querySelectorAll("[data-revela]:not([data-visto])").forEach((el) => io.observe(el));
    observar();
    const mo = new MutationObserver(observar);
    mo.observe(document.body, { childList: true, subtree: true });

    const mover = (ev: PointerEvent) => {
      const c = (ev.target as Element | null)?.closest?.<HTMLElement>(".pz-luz");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      c.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", mover, { passive: true });
    return () => { io.disconnect(); mo.disconnect(); document.removeEventListener("pointermove", mover); };
  }, [caminho]);

  return null;
}
