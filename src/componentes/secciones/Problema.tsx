import { Etiqueta } from "../ui/Etiqueta";

const escenas = [
  ["«El aviso de la reunión quedó en el mensaje 312.»", "Un comunicado oficial se pierde entre fotos, saludos y cadenas. Nadie sabe quién lo leyó."],
  ["«¿Alguien vio lo del alumbrado?»", "El vecino reclama y no sabe si alguien lo tomó. La administración responde lo mismo cinco veces."],
  ["«¿Y por qué subieron las expensas?»", "Llega un número sin explicación, y la pregunta vuelve a la administración."],
];

export function Problema() {
  return (
    <section aria-labelledby="t-problema" className="seccion bg-surface">
      <div className="contenedor grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5" data-rev>
          <Etiqueta>Hoy</Etiqueta>
          <h2 id="t-problema" className="mt-4">Cuando el barrio se maneja por grupo de WhatsApp, se nota.</h2>
        </div>
        <div className="lg:col-span-7 lg:pt-10">
          {escenas.map(([t, d], i) => (
            <div key={t} className="fila" data-rev style={{ ["--d" as string]: `${i * 80}ms` }}>
              <p className="font-display text-[1.45rem] font-semibold leading-snug tracking-tight md:text-[1.7rem]">{t}</p>
              <p className="mt-2 max-w-[44ch] text-text-2">{d}</p>
            </div>
          ))}
          <p className="cita mt-12" data-rev>Yunga no cambia cómo administrás. Hace visible lo que ya hacés.</p>
        </div>
      </div>
    </section>
  );
}
