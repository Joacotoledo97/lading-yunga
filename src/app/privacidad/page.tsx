import type { Metadata } from "next";
import { Pendiente } from "@/componentes/ui/Pendiente";
import { sitio, ruta } from "@/contenido/sitio";

export const metadata: Metadata = {
  title: "Política de privacidad · Yunga",
  description: "Política de privacidad de Yunga (borrador).",
  alternates: { canonical: "/privacidad/" },
};

export default function Pagina() {
  return (
    <main id="contenido" className="contenedor max-w-[46rem] py-20">
      <a href={ruta("/")} className="link text-[0.95rem]">← Volver al inicio</a>
      <p className="etiqueta mt-10">Borrador</p>
      <h1 className="mt-3 !text-[clamp(2.2rem,1.4rem+3.6vw,3.6rem)]">Política de privacidad</h1>
      <p className="mt-4"><Pendiente>revisión legal de este texto antes de publicar</Pendiente></p>
      <div className="mt-8 space-y-5 text-text-2 [&_h2]:mb-2 [&_h2]:mt-10 [&_h2]:text-[1.5rem] [&_h2]:text-text">
        <p>Este es un texto base y simple. Se reemplaza por el definitivo cuando lo revise una persona con criterio legal.</p>
        <h2>Qué datos pedimos</h2>
        <p>Cuando pedís una demo te pedimos tu nombre, un medio de contacto (WhatsApp, teléfono o email), tu rol, tu provincia y, si querés, cuántos barrios y lotes administrás y un mensaje.</p>
        <h2>Para qué los usamos</h2>
        <p>Solo para responderte sobre tu consulta. No los vendemos ni los usamos para otra cosa sin pedirte permiso.</p>
        <h2>Quién los ve y cuánto tiempo los guardamos</h2>
        <p>Los ve el equipo de Yunga. <Pendiente>plazo de conservación y dónde se guardan los pedidos</Pendiente></p>
        <h2>Cómo pedir que los borremos</h2>
        <p>{sitio.email ? `Escribinos a ${sitio.email}` : "Escribinos"} y borramos tus datos. {sitio.email ? null : <Pendiente>email de contacto</Pendiente>} Podés acceder, rectificar o suprimir tus datos según la Ley 25.326 de Protección de Datos Personales; el organismo de control es la Agencia de Acceso a la Información Pública. <Pendiente>revisar la redacción y la inscripción de bases si corresponde</Pendiente></p>
        <h2>Cookies y medición</h2>
        <p>Este sitio no usa cookies de seguimiento. <Pendiente>herramienta de medición sin cookies</Pendiente></p>
      </div>
    </main>
  );
}
