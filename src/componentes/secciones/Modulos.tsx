import { Etiqueta } from "../ui/Etiqueta";
import { Porque } from "../ui/Porque";
import { CtaDemo } from "../ui/Cta";
import { Maqueta } from "../maquetas/Marco";
import { MaquetaPanel } from "../maquetas/MaquetaPanel";
import { MaquetaExpensa } from "../maquetas/MaquetaExpensa";

type Bloque = {
  id: string; num: string; nombre: string; titulo: string; linea: string; filas: string[];
  nota?: string; porque?: string; visual: React.ReactNode; invertir?: boolean;
};

const bloques: Bloque[] = [
  {
    id: "novedades", num: "01", nombre: "Novedades",
    titulo: "Un aviso oficial se lee. Y se sabe quién lo leyó.",
    linea: "Publicá comunicados con categoría y fijalos arriba. Los vecinos los reciben en la app. Vos ves quién los leyó.",
    filas: ["Categorías y fijado, para que lo importante no se hunda.", "Registro de lectura: sabés a quién le llegó.", "Una sola fuente oficial, aparte de las conversaciones del barrio."],
    visual: (
      <Maqueta descripcion="Maqueta del panel con un aviso fijado, «Corte de agua programado», y el contador de lectura: 138 de 200 lotes lo leyeron.">
        <MaquetaPanel vista="lectura" />
      </Maqueta>
    ),
  },
  {
    id: "reclamos", num: "02", nombre: "Reclamos", invertir: true,
    titulo: "Cada reclamo tiene dueño, estado y plazo.",
    linea: "El vecino cuenta el problema con una foto. Ve si alguien lo tomó y para cuándo está previsto. No tiene que volver a preguntar.",
    filas: ["Estados que se ven sin leer: nuevo, en curso, resuelto, cerrado.", "Plazo visible, para el vecino y para vos.", "Historial de todo lo que se hizo, con su porqué."],
    porque: "El alumbrado de la calle 3 se reportó dos veces, lo unificamos en un solo reclamo y avisamos a los dos vecinos.",
    visual: (
      <Maqueta descripcion="Maqueta del panel con la lista de reclamos del barrio. El reclamo «Portón de la calle 3» pasa de Nuevo a En curso y a Resuelto.">
        <MaquetaPanel vista="reclamos" />
      </Maqueta>
    ),
  },
  {
    id: "expensas", num: "03", nombre: "Expensas",
    titulo: "Expensas que se entienden.",
    linea: "Cargás la liquidación que ya hacés: no la calculamos y no reemplazamos a tu contador. Yunga la reparte por lote, la muestra con sus rubros y explica por qué subió.",
    filas: ["Reparto por lote: partes iguales o por coeficiente (m², frente o %).", "El vecino ve su saldo, los rubros y los documentos de cada período.", "El vecino informa su pago y vos lo validás."],
    nota: "Los intereses por mora se muestran como información y no cambian el saldo.",
    visual: (
      <Maqueta descripcion="Maqueta de la pantalla de expensas: saldo de 85.000 pesos, rubros de vigilancia, mantenimiento, servicios, administración y extraordinarias, y la explicación del aumento.">
        <MaquetaExpensa />
      </Maqueta>
    ),
  },
];

export function Modulos() {
  return (
    <section id="como-funciona" aria-labelledby="t-modulos" className="seccion pt-0">
      <div className="contenedor">
        <div className="border-t border-text/80 pt-6 md:pt-10" data-rev>
          <Etiqueta>Cómo funciona</Etiqueta>
          <h2 id="t-modulos" className="mt-4 max-w-[40rem]">Tres cosas que el barrio necesita todos los días.</h2>
        </div>
        <div className="mt-16 space-y-24 md:space-y-32">
          {bloques.map((b) => (
            <article key={b.id} id={b.id} aria-labelledby={`t-${b.id}`} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className={`min-w-0 lg:col-span-5 ${b.invertir ? "lg:order-2 lg:col-start-8" : ""}`} data-rev>
                <p className="flex items-baseline gap-4">
                  <span className="cifra font-display text-[4.5rem] font-bold leading-none text-action/90 md:text-[6rem]">{b.num}</span>
                  <span className="etiqueta">{b.nombre}</span>
                </p>
                <h3 id={`t-${b.id}`} className="mt-4">{b.titulo}</h3>
                <p className="mt-4 text-text-2">{b.linea}</p>
                <ul className="mt-6">
                  {b.filas.map((f) => (
                    <li key={f} className="fila text-[1.02rem]">{f}</li>
                  ))}
                </ul>
                {b.nota ? <p className="mt-3 text-[0.9rem] text-text-2">{b.nota}</p> : null}
                {b.porque ? <div className="mt-5"><Porque>{b.porque}</Porque></div> : null}
              </div>
              <div className={`min-w-0 lg:col-span-7 ${b.invertir ? "lg:order-1 lg:col-start-1" : ""}`} data-rev style={{ ["--d" as string]: "80ms" }}>
                {b.visual}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-divider pt-8" data-rev>
          <p className="font-display text-[1.5rem] font-semibold tracking-tight md:text-[1.8rem]">¿Querés ver cómo quedaría tu barrio?</p>
          <CtaDemo origen="medio" grande />
        </div>
      </div>
    </section>
  );
}

