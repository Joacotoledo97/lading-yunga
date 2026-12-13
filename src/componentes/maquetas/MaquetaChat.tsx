import { Check } from "lucide-react";

// Chat con estética de mensajería (la del producto), sin logo ni nombre de ninguna app de mensajería.
const msgs: { de: "vecino" | "asistente"; texto: string; hora: string }[] = [
  { de: "vecino", texto: "¿Cuánto debo este mes?", hora: "9:41" },
  { de: "asistente", texto: "Lote 47: $ 85.000, vence el 10. Podés informar tu pago desde acá.", hora: "9:41" },
  { de: "vecino", texto: "El portón de la calle 3 no cierra", hora: "9:43" },
  { de: "asistente", texto: "Listo, cargué tu reclamo #31. Plazo previsto: viernes. Te aviso cuando lo tomen.", hora: "9:43" },
];

export function MaquetaChat({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`mx-auto w-full max-w-[340px] select-none overflow-hidden rounded-[22px] border-[1.5px] border-text/80 text-left shadow-[0_24px_48px_-28px_rgba(34,44,37,0.45)] ${className}`}>
      <div className="flex items-center gap-3 bg-[#008069] px-4 py-3 text-white">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 font-display text-sm font-bold">LC</span>
        <div>
          <p className="text-[0.95rem] font-semibold leading-tight">Los Ceibos</p>
          <p className="text-[0.72rem] opacity-85">en línea</p>
        </div>
      </div>
      <div className="chat-guion space-y-2 bg-[#efeae2] px-3 py-4">
        {msgs.map((m, i) => (
          <div key={i} className={`burbuja flex ${m.de === "vecino" ? "justify-end" : "justify-start"}`} style={{ ["--i" as string]: i }}>
            <p className={`max-w-[84%] rounded-[10px] px-3 py-2 text-[0.9rem] leading-snug text-[#111b21] ${m.de === "vecino" ? "bg-[#d9fdd3]" : "bg-white"}`}>
              {m.texto}
              <span className="ml-2 inline-flex translate-y-[3px] items-center gap-0.5 text-[0.66rem] text-[#667781]">
                {m.hora}
                {m.de === "vecino" ? <Check size={12} strokeWidth={2} className="text-[#53bdeb]" /> : null}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
