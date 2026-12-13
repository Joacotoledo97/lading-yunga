import { Pendiente } from "../ui/Pendiente";
import { Email } from "../ui/Email";
import { sitio, ruta } from "@/contenido/sitio";

export function Pie() {
  return (
    <footer className="relative overflow-hidden border-t border-divider pb-24 pt-14 md:pb-14">
      <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${ruta("/topo-pie.svg")})` }} />
      <div className="contenedor relative grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ruta("/logo-yunga.svg")} alt="Yunga" width={160} height={34} className="h-[34px] w-auto" />
          <p className="mt-4 max-w-[26rem] text-[1rem] text-text-2">El barrio, ordenado. Software para barrios privados y countries del norte argentino.</p>
        </div>
        <nav aria-label="Pie" className="md:col-span-3">
          <p className="etiqueta">Sitio</p>
          <ul className="mt-3 space-y-1 text-[1rem]">
            {[["Producto", "#producto"], ["Cómo funciona", "#como-funciona"], ["Preguntas", "#preguntas"], ["Pedir una demo", "#demo"]].map(([t, h]) => (
              <li key={h}><a className="inline-flex min-h-[44px] items-center hover:text-action" href={h}>{t}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal" className="md:col-span-4">
          <p className="etiqueta">Legal y contacto</p>
          <ul className="mt-3 space-y-1 text-[1rem]">
            <li><a className="inline-flex min-h-[44px] items-center hover:text-action" href={ruta("/privacidad/")}>Privacidad</a></li>
            <li><a className="inline-flex min-h-[44px] items-center hover:text-action" href={ruta("/terminos/")}>Términos</a></li>
            <li className="flex min-h-[44px] items-center"><Email className="inline-flex min-h-[44px] items-center hover:text-action" /></li>
          </ul>
        </nav>
      </div>
      <div className="contenedor relative mt-10 border-t border-divider pt-6 text-[0.92rem] text-text-2">
        <p>Barrios privados y countries de Salta, Tucumán y Córdoba.</p>
        <p className="mt-1">© {sitio.anio} {sitio.razonSocial || "Yunga"}. Todos los derechos reservados. {sitio.razonSocial ? null : <Pendiente>razón social</Pendiente>}</p>
      </div>
    </footer>
  );
}
