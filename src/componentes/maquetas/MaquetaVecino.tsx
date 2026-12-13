import { Home, MessageSquareWarning, Wallet, Megaphone, Pin } from "lucide-react";
import { Chip } from "../ui/Chip";

const ic = { size: 18, strokeWidth: 1.5, "aria-hidden": true } as const;

// Celular del vecino con datos de ejemplo. Todo en HTML/CSS con los tokens de la marca.
export function MaquetaVecino({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto w-[286px] select-none overflow-hidden rounded-[30px] border-[1.5px] border-text/80 bg-bg text-left shadow-[0_24px_48px_-24px_rgba(34,44,37,0.45)] ${className}`}
    >
      <div className="bg-surface px-4 pb-3 pt-4">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-divider" />
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-text-2">Los Ceibos · Lote 47</p>
        <p className="font-display text-[1.4rem] font-semibold leading-tight">Hola, Marcela</p>
      </div>
      <div className="space-y-3 px-3 pb-3 pt-3">
        <div className="rounded-[10px] bg-surface p-3.5">
          <p className="text-[0.78rem] text-text-2">Tu saldo · expensas de diciembre</p>
          <p className="cifra font-display text-[2.1rem] font-bold leading-none tracking-tight">$ 85.000</p>
          <div className="mt-2 flex items-center justify-between">
            <Chip tono="warn">Vence el 10</Chip>
            <span className="text-[0.78rem] font-semibold text-action">Ver detalle</span>
          </div>
        </div>
        <div className="rounded-[10px] border border-divider bg-surface p-3.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-text-2">
              <Pin size={13} strokeWidth={1.75} aria-hidden /> Fijado
            </span>
            <Chip tono="nuevo">Nuevo</Chip>
          </div>
          <p className="mt-1.5 text-[0.98rem] font-semibold leading-snug">Corte de agua programado</p>
          <p className="text-[0.85rem] text-text-2">Jueves 18, de 9 a 13 h. Calles 1 a 4.</p>
        </div>
        <div className="rounded-[10px] border border-divider bg-surface p-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[0.95rem] font-semibold leading-snug">Portón de la calle 3</p>
            <Chip tono="info">En curso</Chip>
          </div>
          <p className="text-[0.85rem] text-text-2">Plazo previsto: viernes</p>
        </div>
      </div>
      <div className="flex justify-around border-t border-divider bg-surface px-2 py-2.5 text-[0.68rem] font-semibold text-text-2">
        {[
          [Home, "Inicio", true],
          [MessageSquareWarning, "Reclamos", false],
          [Wallet, "Expensas", false],
          [Megaphone, "Novedades", false],
        ].map(([I, t, a]) => {
          const Icono = I as typeof Home;
          return (
            <span key={t as string} className={`flex flex-col items-center gap-0.5 ${a ? "text-action" : ""}`}>
              <Icono {...ic} />
              {t as string}
            </span>
          );
        })}
      </div>
    </div>
  );
}
