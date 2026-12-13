import { Etiqueta } from "../ui/Etiqueta";
import { CtaDemo } from "../ui/Cta";
import { Pendiente } from "../ui/Pendiente";

export function Precios() {
  return (
    <section id="precios" aria-labelledby="t-precios" className="seccion bg-surface">
      <div className="contenedor grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5" data-rev>
          <Etiqueta>Precios</Etiqueta>
          <h2 id="t-precios" className="mt-4">Un precio por lote, claro y sin letra chica.</h2>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-8" data-rev style={{ ["--d" as string]: "80ms" }}>
          <p className="text-[1.15rem] text-text-2">
            Cobramos por lote, así que el costo se ajusta al tamaño de tu barrio. Armamos una propuesta con tus números en la demo, sin sorpresas ni cargos escondidos. Los barrios que entran primero tienen un precio de fundador.
          </p>
          <p className="mt-4"><Pendiente>precio público y condiciones del programa de barrios fundadores</Pendiente></p>
          <div className="mt-8"><CtaDemo origen="precios">Pedí una demo y una propuesta</CtaDemo></div>
        </div>
      </div>
    </section>
  );
}
