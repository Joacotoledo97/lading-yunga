import { Check, Clock, Hourglass, Circle } from "lucide-react";
import type { Estado } from "@/contenido/modulos";
import { etiquetaEstado } from "@/contenido/modulos";

const s = { size: 13, strokeWidth: 1.75, "aria-hidden": true } as const;

export function ChipModulo({ estado }: { estado: Estado }) {
  const clase = estado === "listo" ? "chip-ok" : estado === "en-camino" ? "chip-info" : "chip-neutro";
  const Icono = estado === "listo" ? Check : estado === "en-camino" ? Hourglass : Clock;
  return (
    <span className={`chip ${clase}`}>
      <Icono {...s} />
      {etiquetaEstado[estado]}
    </span>
  );
}

export function Chip({ tono, children }: { tono: "ok" | "warn" | "info" | "nuevo" | "neutro"; children: React.ReactNode }) {
  return (
    <span className={`chip chip-${tono}`}>
      <Circle {...s} size={8} fill="currentColor" />
      {children}
    </span>
  );
}
