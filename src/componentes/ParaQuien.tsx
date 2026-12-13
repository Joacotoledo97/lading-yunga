"use client";
import { useRef, useState } from "react";

type Tab = { id: string; titulo: string; texto: string; aviso?: boolean };

// Mejora progresiva: sin JavaScript se ven los tres paneles apilados; con JavaScript, pestañas (WAI-ARIA).
export function ParaQuien({ tabs }: { tabs: Tab[] }) {
  const [activa, setActiva] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    else return;
    e.preventDefault();
    setActiva(n);
    refs.current[n]?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label="Para quién es Yunga" className="hidden flex-wrap gap-x-8 gap-y-2 border-b border-divider [.js_&]:flex">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={activa === i}
            aria-controls={`panel-${t.id}`}
            tabIndex={activa === i ? 0 : -1}
            onClick={() => setActiva(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`min-h-[48px] border-b-[3px] px-1 pb-2 pt-3 font-display text-[1.2rem] font-semibold tracking-tight transition-colors ${activa === i ? "border-action text-text" : "border-transparent text-text-2 hover:text-text"}`}
          >
            {t.titulo}
          </button>
        ))}
      </div>
      <div className="mt-2">
        {tabs.map((t, i) => (
          <div
            key={t.id}
            role="tabpanel"
            id={`panel-${t.id}`}
            aria-labelledby={`tab-${t.id}`}
            data-inactivo={activa !== i ? "" : undefined}
            className="py-6"
          >
            <h3 className="mb-3 text-[1.5rem] [.js_&]:sr-only">{t.titulo}</h3>
            <p className="max-w-[40rem] font-display text-[1.5rem] font-medium leading-snug tracking-tight md:text-[1.9rem]">{t.texto}</p>
            {t.aviso ? <p className="mt-3 text-[0.85rem] text-text-2">Todavía no lo validamos con entrevistas.</p> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
