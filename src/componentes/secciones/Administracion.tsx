import { Etiqueta } from "../ui/Etiqueta";
import { Maqueta } from "../maquetas/Marco";
import { MaquetaPanel } from "../maquetas/MaquetaPanel";
import { Porque } from "../ui/Porque";

const filas = [
  "Padrón de personas y lotes, un titular por lote.",
  "Acceso de cada vecino con un link personal.",
  "Un panel que muestra primero lo que pide acción: reclamos sin tomar, pagos por validar, deuda.",
];

export function Administracion() {
  return (
    <section aria-labelledby="t-admin" className="seccion">
      <div className="contenedor grid items-center gap-14 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7 lg:order-2" data-rev>
          <Maqueta descripcion="Maqueta del panel de administración con tres barrios ficticios y lo que pide acción en cada uno." rotulo="Datos de ejemplo · tres barrios ficticios">
            <MaquetaPanel vista="barrios" />
          </Maqueta>
        </div>
        <div className="min-w-0 lg:col-span-5 lg:order-1" data-rev style={{ ["--d" as string]: "80ms" }}>
          <Etiqueta>Para la administración</Etiqueta>
          <h2 id="t-admin" className="mt-4">Una administración, varios barrios. Cada uno con su cara.</h2>
          <p className="mt-5 text-text-2">
            Cambiá de barrio con un toque, sin mezclar datos. Cada barrio puede tener su propia marca, su color, su menú y su pantalla de inicio. Cargás el padrón una vez y después solo lo mantenés.
          </p>
          <ul className="mt-6">
            {filas.map((f) => <li key={f} className="fila text-[1.02rem]">{f}</li>)}
          </ul>
        </div>
      </div>

      <div id="porque" className="contenedor mt-24 md:mt-32">
        <div className="border-t border-text/80 pt-8 md:grid md:grid-cols-12 md:gap-14" data-rev>
          <div className="md:col-span-5">
            <Etiqueta>La firma del producto</Etiqueta>
            <h2 className="mt-4">Cada decisión del barrio, con su porqué.</h2>
          </div>
          <div className="mt-8 md:col-span-7 md:mt-14">
            <p className="max-w-[40rem] text-[1.1rem] text-text-2">
              Cuando Yunga registra algo (un reclamo que se unifica, una expensa que sube, un aviso que se fija), anota el motivo. La administración muestra el valor que aporta y los vecinos dejan de preguntar «¿por qué?».
            </p>
            <div className="mt-8 grid gap-3">
              <Porque>Aviso fijado arriba: el corte de agua del jueves afecta a las calles 1 a 4.</Porque>
              <Porque>Reclamos unificados: dos vecinos reportaron el mismo alumbrado de la calle 3.</Porque>
              <Porque>Expensa +12 %: se sumó un turno de vigilancia nocturna desde marzo.</Porque>
            </div>
            <p className="mt-3 text-[0.8rem] text-text-2">Ejemplos con datos ficticios.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
