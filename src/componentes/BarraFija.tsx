"use client";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

// Barra inferior con «Pedí una demo» solo en móvil: aparece al pasar el hero y se esconde cuando el formulario está a la vista.
export function BarraFija() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const demo = document.getElementById("demo");
    if (!hero || !demo || !("IntersectionObserver" in window)) return;
    let pasoHero = false, enDemo = false;
    const act = () => setVisible(pasoHero && !enDemo);
    const a = new IntersectionObserver(([e]) => { pasoHero = !e.isIntersecting && e.boundingClientRect.top < 0; act(); });
    const b = new IntersectionObserver(([e]) => { enDemo = e.isIntersecting; act(); });
    a.observe(hero); b.observe(demo);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-divider bg-bg/95 p-3 transition-transform duration-200 ease-out sm:hidden ${visible ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!visible}
    >
      <a href="#demo" tabIndex={visible ? 0 : -1} data-evento="cta_demo_click" data-origen="barra-fija" className="btn btn-primario btn-lg w-full">
        Pedí una demo <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
      </a>
    </div>
  );
}
