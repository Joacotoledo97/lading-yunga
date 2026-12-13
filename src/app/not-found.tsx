import { ruta } from "@/contenido/sitio";
import { Topografia } from "@/componentes/ui/Topografia";

export const metadata = { title: "No encontramos esa página · Yunga", robots: { index: false } };

export default function NoEncontrada() {
  return (
    <main id="contenido" className="relative grid min-h-[80vh] place-items-center overflow-hidden px-5 py-24">
      <Topografia anillos={12} semilla={5} className="absolute inset-0 h-full w-full opacity-70" />
      <div className="relative max-w-[36rem]">
        <p className="etiqueta">Error 404</p>
        <h1 className="mt-4 !text-[clamp(2.4rem,1.6rem+4vw,4rem)]">Esta página no está en el mapa.</h1>
        <p className="mt-5 text-text-2">Puede que el link haya cambiado. Volvé al inicio y seguimos desde ahí.</p>
        <a className="btn btn-primario btn-lg mt-8" href={ruta("/")}>Ir al inicio</a>
      </div>
    </main>
  );
}
