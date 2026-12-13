import { ArrowRight } from "lucide-react";

type Props = { origen: string; className?: string; children?: React.ReactNode; grande?: boolean; variante?: "primario" | "invertido" };

// Misma etiqueta en todos lados: «Pedí una demo». El atributo data-evento sirve para medir desde qué lugar se hizo clic.
export function CtaDemo({ origen, className = "", children = "Pedí una demo", grande, variante = "primario" }: Props) {
  return (
    <a
      href="#demo"
      data-evento="cta_demo_click"
      data-origen={origen}
      className={`btn ${variante === "invertido" ? "btn-invertido" : "btn-primario"} ${grande ? "btn-lg" : ""} ${className}`}
    >
      {children}
      <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
    </a>
  );
}
