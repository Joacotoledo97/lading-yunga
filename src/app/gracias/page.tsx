import { ruta } from "@/contenido/sitio";
import type { Metadata } from "next";
import { Topografia } from "@/componentes/ui/Topografia";

export const metadata: Metadata = {
  title: "Gracias · Yunga",
  robots: { index: false, follow: false },
  alternates: { canonical: "/gracias/" },
};

export default function Gracias() {
  return (
    <main id="contenido" className="relative grid min-h-[80vh] place-items-center overflow-hidden px-5 py-24">
      <Topografia anillos={12} semilla={3} className="absolute inset-0 h-full w-full opacity-70" />
      <div className="relative max-w-[36rem]">
        <p className="etiqueta">Pedido recibido</p>
        <h1 className="mt-4 !text-[clamp(2.4rem,1.6rem+4vw,4rem)]">Listo, te escribimos en un día hábil.</h1>
        <p className="mt-5 text-text-2">Mientras tanto, mirá las preguntas frecuentes o volvé al inicio.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a className="btn btn-primario btn-lg" href={ruta("/#preguntas")}>Ver preguntas frecuentes</a>
          <a className="btn btn-secundario btn-lg" href={ruta("/")}>Volver al inicio</a>
        </div>
      </div>
    </main>
  );
}
