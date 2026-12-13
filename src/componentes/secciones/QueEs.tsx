import { Etiqueta } from "../ui/Etiqueta";

const datos = [
  ["Un solo lugar", "para los avisos, los reclamos y las expensas."],
  ["Cada barrio, aparte", "los datos de un barrio nunca se mezclan con los de otro."],
  ["Desde el celu", "se instala como app, sin tienda y sin contraseñas que recordar: cada vecino entra con su link personal."],
];

export function QueEs() {
  return (
    <section id="producto" aria-labelledby="t-queEs" className="seccion pb-16 md:pb-24">
      <div className="contenedor">
        <div className="max-w-[52rem]" data-rev>
          <Etiqueta>Qué es Yunga</Etiqueta>
          <h2 id="t-queEs" className="mt-4">Un software para administrar barrios privados, sin perder el trato de barrio.</h2>
          <p className="mt-7 max-w-[46rem] text-[1.15rem] text-text-2 md:text-[1.25rem]">
            Yunga es un software para barrios privados, countries y comunidades del norte argentino. Reúne en un solo lugar los avisos oficiales, los reclamos con seguimiento y las expensas explicadas. Los vecinos lo usan desde el celular, sin descargar nada de una tienda. La administración lo maneja desde un panel y, si gestiona varios barrios, los ve todos juntos y por separado.
          </p>
        </div>
        <dl className="mt-14 grid border-t border-text/80 md:grid-cols-3">
          {datos.map(([t, d], i) => (
            <div key={t} className={`py-6 md:pr-8 ${i > 0 ? "md:border-l md:border-divider md:pl-8" : ""}`} data-rev style={{ ["--d" as string]: `${i * 80}ms` }}>
              <dt className="font-display text-[1.5rem] font-semibold tracking-tight">{t}</dt>
              <dd className="mt-2 text-[1rem] text-text-2">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
