"use client";
import { useEffect } from "react";

// Marca como «visto» lo que entra en pantalla. Sin JavaScript (o con movimiento reducido) todo se ve desde el principio.
export function Animaciones() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-rev], .chat-guion, .ciclo"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("visto"));
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visto");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((e) => io.observe(e));

    // Eventos de medición: se emiten como evento de ventana (yunga:evento) y, si hay Plausible, a Plausible.
    const onClick = (ev: MouseEvent) => {
      const t = (ev.target as HTMLElement | null)?.closest<HTMLElement>("[data-evento]");
      if (!t) return;
      const detail = { nombre: t.dataset.evento ?? "", origen: t.dataset.origen ?? "" };
      window.dispatchEvent(new CustomEvent("yunga:evento", { detail }));
      const p = (window as unknown as { plausible?: (n: string, o?: unknown) => void }).plausible;
      if (typeof p === "function") p(detail.nombre, { props: { origen: detail.origen } });
    };
    document.addEventListener("click", onClick);
    return () => { io.disconnect(); document.removeEventListener("click", onClick); };
  }, []);
  return null;
}
