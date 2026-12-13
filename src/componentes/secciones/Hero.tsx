import { Topografia } from "../ui/Topografia";
import { Etiqueta } from "../ui/Etiqueta";
import { CtaDemo } from "../ui/Cta";
import { MaquetaVecino } from "../maquetas/MaquetaVecino";
import { MaquetaPanel } from "../maquetas/MaquetaPanel";
import { Maqueta } from "../maquetas/Marco";
import { linkWhatsapp, MENSAJE_DEMO, sitio } from "@/contenido/sitio";
import { Pendiente } from "../ui/Pendiente";

export function Hero() {
  const wa = linkWhatsapp(MENSAJE_DEMO);
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-12 md:pb-28 md:pt-20">
      <Topografia dibuja anillos={16} semilla={1} className="absolute inset-0 h-full w-full opacity-[0.75]" />
      <div className="contenedor relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Etiqueta>Software para barrios privados y countries · NOA</Etiqueta>
          <h1 className="mt-5">El barrio, ordenado.</h1>
          <p className="mt-6 max-w-[34rem] text-[1.2rem] leading-[1.5] text-text-2 md:text-[1.3rem]">
            Avisos oficiales que se leen, reclamos que no se pierden y expensas que se entienden. Una app que los vecinos ya saben usar, y un panel que le devuelve horas a la administración.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
            <CtaDemo origen="hero" grande />
            <a href="#como-funciona" data-evento="cta_ver_como_funciona" className="btn btn-secundario btn-lg">Ver cómo funciona</a>
          </div>
          <p className="mt-5 max-w-[32rem] text-[0.95rem] text-text-2">
            Demo de 20 minutos, por videollamada o en tu barrio. Sin compromiso.
            {" "}
            {wa ? (
              <>O <a className="link" data-evento="whatsapp_click" data-origen="hero" href={wa}>escribinos por WhatsApp</a>.</>
            ) : (
              <>O por WhatsApp: <Pendiente>número de WhatsApp de la empresa</Pendiente></>
            )}
          </p>
          <p className="mt-10 flex items-center gap-3 text-[0.95rem] font-semibold">
            <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true"><path d="M1 12 C8 12 8 2 17 2 S26 12 33 12" fill="none" stroke="var(--c-accent)" strokeWidth="1.5" /></svg>
            Hecho en Salta, para los barrios del norte.
          </p>
        </div>
        <div className="relative lg:col-span-7">
          <Maqueta
            descripcion="Maqueta del panel de administración con la lista de reclamos del barrio Los Ceibos y, delante, la pantalla de inicio de la app del vecino con su saldo y un aviso fijado."
            rotulo="Datos de ejemplo · Barrio Los Ceibos (demo)"
          >
            <div className="relative mx-auto flex max-w-[520px] flex-col gap-6 lg:block lg:h-[610px] lg:max-w-none">
              <MaquetaPanel compacto vista="reclamos" className="w-full lg:absolute lg:right-0 lg:top-0 lg:w-[66%]" />
              <MaquetaVecino className="lg:absolute lg:left-0 lg:top-[88px]" />
            </div>
          </Maqueta>
        </div>
      </div>
      <span className="sr-only">{sitio.descripcionCorta}</span>
    </section>
  );
}
