import { Formulario } from "../Formulario";
import { Pendiente } from "../ui/Pendiente";
import { linkWhatsapp, MENSAJE_DEMO, sitio, ruta } from "@/contenido/sitio";

export function Cierre() {
  const wa = linkWhatsapp(MENSAJE_DEMO);
  return (
    <section id="demo" aria-labelledby="t-cierre" className="sobre-verde relative overflow-hidden bg-action py-24 text-surface md:py-32">
      <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${ruta("/topo-cierre.svg")})` }} />
      <div className="contenedor relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ruta("/isotipo-crema.svg")} alt="" width={88} height={88} className="mb-6 h-[88px] w-[88px]" />
          <h2 id="t-cierre" className="!text-surface">Ordenemos tu barrio.</h2>
          <p className="mt-5 max-w-[30rem] text-[1.15rem] text-surface/90">
            Contanos cómo trabajás hoy y te mostramos cómo quedaría en Yunga. Te escribimos en un día hábil.
          </p>
          <div className="mt-8 border-t border-surface/30 pt-5 text-[1rem]">
            <p className="font-semibold">También podés escribirnos:</p>
            <p className="mt-2">
              {wa ? <a className="underline underline-offset-2" data-evento="whatsapp_click" data-origen="cierre" href={wa}>WhatsApp</a> : <Pendiente>número de WhatsApp</Pendiente>}
              {" · "}
              <a className="underline underline-offset-2" href={`mailto:${sitio.email}`}>{sitio.email}</a>
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Formulario />
          <noscript>
            <p className="mt-4 text-[0.95rem]">Este formulario necesita JavaScript. Escribinos a <a className="underline" href={`mailto:${sitio.email}`}>{sitio.email}</a>.</p>
          </noscript>
        </div>
      </div>
    </section>
  );
}
