import { Etiqueta } from "../ui/Etiqueta";
import { ParaQuien } from "../ParaQuien";

const tabs = [
  { id: "administraciones", titulo: "Administraciones", texto: "Menos mensajes repetidos, más control de lo que está pendiente. Un panel para todos tus barrios." },
  { id: "comisiones", titulo: "Comisiones y consejos", texto: "Transparencia sin esfuerzo: los vecinos ven en qué se gasta y qué se hizo.", aviso: true },
  { id: "desarrolladores", titulo: "Desarrolladores de loteos", texto: "Entregá un barrio que ya viene ordenado desde el primer vecino.", aviso: true },
];

export function Destinatarios() {
  return (
    <section id="para-quien" aria-labelledby="t-para" className="seccion bg-surface">
      <div className="contenedor">
        <div data-rev>
          <Etiqueta>Para quién</Etiqueta>
          <h2 id="t-para" className="mt-4 max-w-[40rem]">Pensado para quien hace que el barrio funcione.</h2>
        </div>
        <div className="mt-10 max-w-[56rem]" data-rev>
          <ParaQuien tabs={tabs} />
        </div>
        <p className="mt-8 border-t border-divider pt-6 text-[1.05rem] md:max-w-[56rem]" data-rev>
          <strong className="font-display text-[1.25rem] font-semibold">Y para el vecino:</strong>{" "}
          todo lo del barrio en un solo lugar, en el celu, en pocos toques.
        </p>
      </div>
    </section>
  );
}
