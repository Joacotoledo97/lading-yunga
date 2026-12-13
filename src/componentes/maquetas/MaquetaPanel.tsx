import { LayoutDashboard, Megaphone, MessageSquareWarning, Wallet, Users, ChevronDown, Eye } from "lucide-react";
import { Chip } from "../ui/Chip";

const ic = { size: 16, strokeWidth: 1.5, "aria-hidden": true } as const;

type Vista = "reclamos" | "lectura" | "barrios";

const nav = [
  [LayoutDashboard, "Inicio", "barrios"],
  [Megaphone, "Novedades", "lectura"],
  [MessageSquareWarning, "Reclamos", "reclamos"],
  [Wallet, "Expensas", ""],
  [Users, "Vecinos", ""],
] as const;

export function MaquetaPanel({ vista = "reclamos", className = "", compacto = false }: { vista?: Vista; className?: string; compacto?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`select-none overflow-hidden rounded-[12px] border-[1.5px] border-text/80 bg-surface text-left shadow-[0_24px_48px_-28px_rgba(34,44,37,0.4)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-divider bg-sunken/60 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-divider" />
        <span className="h-2 w-2 rounded-full bg-divider" />
        <span className="h-2 w-2 rounded-full bg-divider" />
        <span className="ml-3 text-[0.72rem] font-semibold tracking-wide text-text-2">Panel de administración</span>
      </div>
      <div className={compacto ? "grid grid-cols-1" : "grid grid-cols-1 sm:grid-cols-[156px_1fr]"}>
        <div className={`hidden border-r border-divider bg-bg p-3 ${compacto ? "" : "sm:block"} ${compacto ? "!hidden" : ""}`}>
          <div className="mb-3 flex items-center justify-between rounded-[6px] border border-divider bg-surface px-2.5 py-2 text-[0.8rem] font-semibold">
            <span className="truncate">{vista === "barrios" ? "Mis barrios" : "Los Ceibos"}</span>
            <ChevronDown size={14} strokeWidth={1.75} aria-hidden />
          </div>
          {nav.map(([I, t, v]) => {
            const Icono = I;
            const activo = v === vista;
            return (
              <p key={t} className={`mb-0.5 flex items-center gap-2 rounded-[6px] px-2.5 py-2 text-[0.8rem] font-semibold ${activo ? "bg-action-subtle text-action" : "text-text-2"}`}>
                <Icono {...ic} />
                {t}
              </p>
            );
          })}
        </div>
        <div className={`min-w-0 p-4 sm:p-5 ${compacto ? "lg:pl-[104px]" : ""}`}>
          {vista === "reclamos" && <Reclamos />}
          {vista === "lectura" && <Lectura />}
          {vista === "barrios" && <Barrios />}
        </div>
      </div>
    </div>
  );
}

function Reclamos() {
  const filas: [string, string, React.ReactNode][] = [
    ["Alumbrado de la calle 3", "Lote 12 · hace 1 día", <Chip key="a" tono="nuevo">Nuevo</Chip>],
    ["Portón de la calle 3", "Lote 47 · plazo viernes", <span key="b" className="ciclo"><span className="est-1"><Chip tono="nuevo">Nuevo</Chip></span><span className="est-2"><Chip tono="info">En curso</Chip></span><span className="est-3"><Chip tono="ok">Resuelto</Chip></span></span>],
    ["Poda en el espacio común", "Lote 88 · plazo martes", <Chip key="c" tono="info">En curso</Chip>],
    ["Pérdida de agua en vereda", "Lote 130 · cerrado", <Chip key="d" tono="neutro">Cerrado</Chip>],
  ];
  return (
    <>
      <p className="font-display text-[1.15rem] font-semibold">Reclamos</p>
      <div className="mt-2">
        {filas.map(([t, d, c]) => (
          <div key={t} className="flex items-center justify-between gap-3 border-t border-divider py-2.5">
            <div className="min-w-0">
              <p className="truncate text-[0.9rem] font-semibold">{t}</p>
              <p className="text-[0.76rem] text-text-2">{d}</p>
            </div>
            {c}
          </div>
        ))}
      </div>
    </>
  );
}

function Lectura() {
  return (
    <>
      <p className="font-display text-[1.15rem] font-semibold">Corte de agua programado</p>
      <p className="text-[0.8rem] text-text-2">Publicado hoy · Categoría: Servicios · Fijado</p>
      <div className="mt-4 rounded-[10px] bg-bg p-4">
        <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-text-2"><Eye size={15} strokeWidth={1.5} aria-hidden /> Lectura</p>
        <p className="cifra mt-1 font-display text-[2rem] font-bold leading-none">138 <span className="text-[1rem] font-semibold text-text-2">de 200 lotes</span></p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-sunken"><div className="h-full w-[69%] rounded-full bg-action" /></div>
        <p className="mt-2 text-[0.78rem] text-text-2">Falta que lo lean 62 lotes. Podés reenviarlo por el asistente.</p>
      </div>
    </>
  );
}

function Barrios() {
  const filas: [string, string, string][] = [
    ["Los Ceibos", "200 lotes", "3 reclamos sin tomar"],
    ["Altos del Valle", "64 lotes", "2 pagos por validar"],
    ["La Cumbre", "38 lotes", "Todo al día"],
  ];
  return (
    <>
      <p className="font-display text-[1.15rem] font-semibold">Tus barrios</p>
      <p className="text-[0.8rem] text-text-2">Lo que pide acción, primero.</p>
      <div className="mt-2">
        {filas.map(([n, l, a]) => (
          <div key={n} className="flex items-center justify-between gap-3 border-t border-divider py-2.5">
            <div>
              <p className="text-[0.92rem] font-semibold">{n}</p>
              <p className="text-[0.76rem] text-text-2">{l}</p>
            </div>
            <span className="text-[0.8rem] font-semibold text-text-2">{a}</span>
          </div>
        ))}
      </div>
    </>
  );
}
