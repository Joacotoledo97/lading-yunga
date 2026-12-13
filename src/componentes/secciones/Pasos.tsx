import { Etiqueta } from "../ui/Etiqueta";
import { CtaDemo } from "../ui/Cta";
import { Pendiente } from "../ui/Pendiente";

const pasos = [
  ["1", "Hablamos.", "Una demo corta, con un barrio de ejemplo. Nos contás cómo trabajás hoy."],
  ["2", "Cargamos tu barrio.", "Con tu padrón y tu última liquidación armamos el barrio. Vos no tenés que cambiar cómo liquidás."],
  ["3", "Los vecinos entran por un link.", "Cada vecino recibe su link personal. Sin contraseñas, sin tienda de apps y con una guía para sumarla al celu."],
];

export function Pasos() {
  return (
    <section aria-labelledby="t-pasos" className="seccion pb-16 md:pb-24">
      <div className="contenedor">
        <div data-rev>
          <Etiqueta>Cómo arrancamos</Etiqueta>
          <h2 id="t-pasos" className="mt-4 max-w-[44rem]">De la primera charla a tu primer aviso, sin vueltas.</h2>
        </div>
        <ol className="mt-14 grid gap-0 border-t border-text/80 md:grid-cols-3">
          {pasos.map(([n, t, d], i) => (
            <li key={n} className={`py-7 md:pr-8 ${i > 0 ? "md:border-l md:border-divider md:pl-8" : ""}`} data-rev style={{ ["--d" as string]: `${i * 80}ms` }}>
              <span className="cifra font-display text-[3.5rem] font-bold leading-none text-action/90">{n}</span>
              <h3 className="mt-4 text-[1.6rem]">{t}</h3>
              <p className="mt-2 text-text-2">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[0.9rem] text-text-2">
          Plazo de la carga: «en pocos días». <Pendiente>medirlo en el piloto antes de publicar un número</Pendiente>
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6" data-rev>
          <p className="font-display text-[1.5rem] font-semibold tracking-tight">¿Querés ver cómo quedaría tu barrio?</p>
          <CtaDemo origen="pasos" />
        </div>
      </div>
    </section>
  );
}
