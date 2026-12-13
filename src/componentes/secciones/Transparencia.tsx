import { Etiqueta } from "../ui/Etiqueta";
import { ChipModulo } from "../ui/Chip";
import { Pendiente } from "../ui/Pendiente";
import { modulos } from "@/contenido/modulos";

export function Transparencia() {
  const hoy = modulos.filter((m) => m.hoy);
  const despues = modulos.filter((m) => !m.hoy);
  return (
    <section aria-labelledby="t-transp" className="seccion pt-0">
      <div className="contenedor">
        <div className="border-t border-text/80 pt-8" data-rev>
          <Etiqueta>Sin letra chica</Etiqueta>
          <h2 id="t-transp" className="mt-4 max-w-[40rem]">Lo que Yunga hace hoy, y lo que viene.</h2>
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16" data-rev>
          <div>
            <h3 className="text-[1.5rem]">Hoy</h3>
            <ul className="mt-4">
              {hoy.map((m) => (
                <li key={m.id} className="fila flex items-center justify-between gap-4 text-[1.02rem]">
                  {m.nombre}
                  <ChipModulo estado={m.estado} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[1.5rem]">Después</h3>
            <ul className="mt-4">
              {despues.map((m) => (
                <li key={m.id} className="fila flex items-center justify-between gap-4 text-[1.02rem]">
                  {m.nombre}
                  <ChipModulo estado={m.estado} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 max-w-[46rem] space-y-4 text-text-2" data-rev>
          <p>
            Los datos de cada barrio están separados de los de los demás y el acceso se hace del lado del servidor. No calculamos tu liquidación ni cobramos las expensas por vos: las organizás vos y Yunga las vuelve claras.
          </p>
          <p>
            Estamos armando nuestro primer piloto en Salta. Si querés ser de los primeros barrios, hablemos.{" "}
            <Pendiente>texto legal de datos personales (Ley 25.326) y programa de barrios fundadores</Pendiente>
          </p>
        </div>
      </div>
    </section>
  );
}
