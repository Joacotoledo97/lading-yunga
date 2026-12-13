import { Barra } from "@/componentes/secciones/Barra";
import { Hero } from "@/componentes/secciones/Hero";
import { Problema } from "@/componentes/secciones/Problema";
import { QueEs } from "@/componentes/secciones/QueEs";
import { Modulos } from "@/componentes/secciones/Modulos";
import { Asistente } from "@/componentes/secciones/Asistente";
import { Administracion } from "@/componentes/secciones/Administracion";
import { Destinatarios } from "@/componentes/secciones/Destinatarios";
import { Pasos } from "@/componentes/secciones/Pasos";
import { Transparencia } from "@/componentes/secciones/Transparencia";
import { Precios } from "@/componentes/secciones/Precios";
import { Preguntas } from "@/componentes/secciones/Preguntas";
import { Cierre } from "@/componentes/secciones/Cierre";
import { Pie } from "@/componentes/secciones/Pie";
import { BarraFija } from "@/componentes/BarraFija";
import { grafoJsonLd } from "@/seo/json-ld";

export default function Pagina() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(grafoJsonLd()) }} />
      <Barra />
      <main id="contenido">
        <Hero />
        <Problema />
        <QueEs />
        <Modulos />
        <Asistente />
        <Administracion />
        <Destinatarios />
        <Pasos />
        <Transparencia />
        <Precios />
        <Preguntas />
        <Cierre />
      </main>
      <Pie />
      <BarraFija />
    </>
  );
}
