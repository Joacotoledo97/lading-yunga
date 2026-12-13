import { FileText } from "lucide-react";
import { Porque } from "../ui/Porque";

const rubros: [string, number, number][] = [
  ["Vigilancia", 38000, 45],
  ["Mantenimiento", 21000, 25],
  ["Servicios", 14500, 17],
  ["Administración", 8500, 10],
  ["Extraordinarias", 3000, 3.5],
];
const pesos = (n: number) => "$ " + n.toLocaleString("es-AR");

export function MaquetaExpensa({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`select-none rounded-[14px] border-[1.5px] border-text/80 bg-surface p-5 text-left shadow-[0_24px_48px_-28px_rgba(34,44,37,0.4)] sm:p-6 ${className}`}>
      <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-text-2">Expensas · diciembre</p>
      <div className="mt-1 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <p className="cifra whitespace-nowrap font-display text-[2.4rem] font-bold leading-none tracking-tight">$ 85.000</p>
        <p className="text-[0.85rem] font-semibold text-accent">Subió 12 % vs. noviembre</p>
      </div>
      <div className="mt-5 space-y-3">
        {rubros.map(([n, v, w]) => (
          <div key={n}>
            <div className="flex justify-between text-[0.88rem]">
              <span className="font-semibold">{n}</span>
              <span className="cifra text-text-2">{pesos(v)}</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-sunken"><div className="h-full rounded-full bg-action" style={{ width: `${w * 2}%` }} /></div>
          </div>
        ))}
      </div>
      <div className="mt-5">
        <Porque>Se sumó un turno de vigilancia nocturna desde marzo.</Porque>
      </div>
      <div className="mt-4 flex items-center gap-2 border-t border-divider pt-3 text-[0.85rem] font-semibold text-action">
        <FileText size={16} strokeWidth={1.5} aria-hidden /> Liquidación de diciembre (PDF)
      </div>
    </div>
  );
}
