import type { Metadata } from "next";
import { Pendiente } from "@/componentes/ui/Pendiente";
import { sitio, ruta } from "@/contenido/sitio";

export const metadata: Metadata = {
  title: "Términos de uso · Yunga",
  description: "Términos de uso de Yunga (borrador).",
  alternates: { canonical: "/terminos/" },
};

export default function Pagina() {
  return (
    <main id="contenido" className="contenedor max-w-[46rem] py-20">
      <a href={ruta("/")} className="link text-[0.95rem]">← Volver al inicio</a>
      <p className="etiqueta mt-10">Borrador</p>
      <h1 className="mt-3 !text-[clamp(2.2rem,1.4rem+3.6vw,3.6rem)]">Términos de uso</h1>
      <p className="mt-4"><Pendiente>revisión legal de este texto antes de publicar</Pendiente></p>
      <div className="mt-8 space-y-5 text-text-2 [&_h2]:mb-2 [&_h2]:mt-10 [&_h2]:text-[1.5rem] [&_h2]:text-text">
        <p>Este sitio es informativo. La información puede cambiar a medida que el producto avanza: los módulos marcados como «En camino» o «Próximamente» todavía no están disponibles.</p>
        <h2>Alcance</h2>
        <p>Pedir una demo no genera ningún compromiso de contratación. Las condiciones del servicio, el precio y el plazo se acuerdan por escrito con cada administración. <Pendiente>términos del servicio y razón social</Pendiente></p>
        <h2>Propiedad</h2>
        <p>El nombre, el logo y el contenido de este sitio pertenecen a Yunga. Todos los derechos reservados. <Pendiente>razón social y búsqueda de antecedentes del nombre</Pendiente></p>
      </div>
    </main>
  );
}
