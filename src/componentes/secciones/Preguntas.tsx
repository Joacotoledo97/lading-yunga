import { Plus } from "lucide-react";
import { Etiqueta } from "../ui/Etiqueta";
import { faq } from "@/contenido/faq";

export function Preguntas() {
  return (
    <section id="preguntas" aria-labelledby="t-faq" className="seccion">
      <div className="contenedor grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4" data-rev>
          <Etiqueta>Preguntas frecuentes</Etiqueta>
          <h2 id="t-faq" className="mt-4">Lo que nos preguntan antes de arrancar.</h2>
        </div>
        <div className="lg:col-span-8" data-rev style={{ ["--d" as string]: "80ms" }}>
          {faq.map((f) => (
            <details key={f.q} className="faq">
              <summary>
                <h3 className="!text-[1.2rem] !font-semibold md:!text-[1.3rem]">{f.q}</h3>
                <Plus className="mas" size={22} strokeWidth={1.75} aria-hidden />
              </summary>
              <p className="resp">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
