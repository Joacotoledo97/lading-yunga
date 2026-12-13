"use client";
import { useRef, useState } from "react";
import { sitio, MENSAJE_DEMO, ruta } from "@/contenido/sitio";

type Errores = Partial<Record<"nombre" | "contacto" | "rol" | "provincia" | "consentimiento", string>>;

const roles = ["Administración", "Comisión o consejo", "Desarrollador de loteo", "Vecino", "Otro"];
const provincias = ["Salta", "Tucumán", "Córdoba", "Otra"];

function evento(nombre: string, datos: Record<string, string> = {}) {
  window.dispatchEvent(new CustomEvent("yunga:evento", { detail: { nombre, ...datos } }));
  const p = (window as unknown as { plausible?: (n: string, o?: unknown) => void }).plausible;
  if (typeof p === "function") p(nombre, { props: datos });
}

export function Formulario() {
  const [errores, setErrores] = useState<Errores>({});
  const [estado, setEstado] = useState<"reposo" | "enviando" | "ok" | "error" | "sin-destino">("reposo");
  const inicio = useRef<number>(0);
  const empezo = useRef(false);

  const mailtoBase = sitio.email ? `mailto:${sitio.email}` : undefined;
  const enlaceEmail = mailtoBase ? <a className="underline" href={mailtoBase}>{sitio.email}</a> : null;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const err: Errores = {};
    if (v("nombre").length < 2) err.nombre = "Escribí tu nombre para que sepamos a quién responderle.";
    if (v("contacto").replace(/\D/g, "").length < 7 && !/.+@.+\..+/.test(v("contacto"))) err.contacto = "Dejanos un WhatsApp o teléfono con código de área, o un email.";
    if (!v("rol")) err.rol = "Elegí una opción.";
    if (!v("provincia")) err.provincia = "Elegí una opción.";
    if (f.get("consentimiento") !== "on") err.consentimiento = "Necesitamos que lo aceptes para poder contactarte.";
    setErrores(err);
    if (Object.keys(err).length) {
      const primero = Object.keys(err)[0];
      document.getElementById(`f-${primero}`)?.focus();
      return;
    }
    // Trampa para bots: campo oculto o llenado en menos de 3 segundos.
    if (v("web") || Date.now() - inicio.current < 3000) {
      setEstado("ok");
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const lead: Record<string, string> = {
      nombre: v("nombre"), contacto: v("contacto"), rol: v("rol"), provincia: v("provincia"),
      barrios_y_lotes: v("barrios"), mensaje: v("mensaje"), pagina: window.location.href.split("#")[0],
    };
    ["utm_source", "utm_medium", "utm_campaign", "ref"].forEach((k) => { const x = params.get(k); if (x) lead[k] = x; });

    setEstado("enviando");
    try {
      if (sitio.formularioEndpoint) {
        const r = await fetch(sitio.formularioEndpoint, {
          method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(lead),
        });
        if (!r.ok) throw new Error("fallo");
        evento("form_submit", { via: "endpoint" });
        window.location.href = ruta("/gracias/");
        return;
      }
      const texto = `${MENSAJE_DEMO}\n\nNombre: ${lead.nombre}\nContacto: ${lead.contacto}\nSoy: ${lead.rol}\nProvincia: ${lead.provincia}\nBarrios y lotes: ${lead.barrios_y_lotes || "-"}\n${lead.mensaje ? "Mensaje: " + lead.mensaje : ""}`;
      if (sitio.whatsapp) {
        evento("form_submit", { via: "whatsapp" });
        window.location.href = `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(texto)}`;
      } else if (mailtoBase) {
        evento("form_submit", { via: "email" });
        window.location.href = `${mailtoBase}?subject=${encodeURIComponent("Pedido de demo de Yunga")}&body=${encodeURIComponent(texto)}`;
      } else {
        setEstado("sin-destino");
        return;
      }
      setEstado("ok");
    } catch {
      setEstado("error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      onFocus={() => {
        if (!empezo.current) { empezo.current = true; inicio.current = Date.now(); evento("form_start"); }
      }}
      action={mailtoBase}
      method="post"
      encType="text/plain"
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      aria-describedby="form-estado"
    >
      <div className="campo">
        <label htmlFor="f-nombre">Nombre</label>
        <input id="f-nombre" name="nombre" autoComplete="name" aria-invalid={!!errores.nombre} aria-describedby={errores.nombre ? "e-nombre" : undefined} />
        {errores.nombre ? <p id="e-nombre" className="error">{errores.nombre}</p> : null}
      </div>
      <div className="campo">
        <label htmlFor="f-contacto">WhatsApp o teléfono</label>
        <input id="f-contacto" name="contacto" autoComplete="tel" inputMode="tel" aria-invalid={!!errores.contacto} aria-describedby={errores.contacto ? "e-contacto" : "a-contacto"} />
        {errores.contacto ? <p id="e-contacto" className="error">{errores.contacto}</p> : <p id="a-contacto" className="ayuda">Con código de área. Ejemplo: 387 555 0000.</p>}
      </div>
      <div className="campo">
        <label htmlFor="f-rol">Soy…</label>
        <select id="f-rol" name="rol" defaultValue="" aria-invalid={!!errores.rol} aria-describedby={errores.rol ? "e-rol" : undefined}>
          <option value="" disabled>Elegí una opción</option>
          {roles.map((r) => <option key={r}>{r}</option>)}
        </select>
        {errores.rol ? <p id="e-rol" className="error">{errores.rol}</p> : null}
      </div>
      <div className="campo">
        <label htmlFor="f-provincia">Provincia</label>
        <select id="f-provincia" name="provincia" defaultValue="" aria-invalid={!!errores.provincia} aria-describedby={errores.provincia ? "e-provincia" : undefined}>
          <option value="" disabled>Elegí una opción</option>
          {provincias.map((r) => <option key={r}>{r}</option>)}
        </select>
        {errores.provincia ? <p id="e-provincia" className="error">{errores.provincia}</p> : null}
      </div>
      <div className="campo sm:col-span-2">
        <label htmlFor="f-barrios">¿Cuántos barrios y cuántos lotes?</label>
        <input id="f-barrios" name="barrios" aria-describedby="a-barrios" />
        <p id="a-barrios" className="ayuda">Ejemplo: 2 barrios, 150 lotes. Es opcional.</p>
      </div>
      <div className="campo sm:col-span-2">
        <label htmlFor="f-mensaje">Contanos algo más (opcional)</label>
        <textarea id="f-mensaje" name="mensaje" />
      </div>
      {/* Campo trampa: las personas no lo ven ni lo llenan. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="f-web">Sitio web</label>
        <input id="f-web" name="web" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <label className="flex min-h-[44px] cursor-pointer items-start gap-3 text-[0.98rem]">
          <input id="f-consentimiento" type="checkbox" name="consentimiento" className="mt-1 h-5 w-5 flex-none accent-[#386349]" aria-invalid={!!errores.consentimiento} aria-describedby={errores.consentimiento ? "e-consentimiento" : undefined} />
          <span>
            Acepto que me contacten por mi consulta. Leí la <a className="underline underline-offset-2" href={ruta("/privacidad/")}>política de privacidad</a>.
          </span>
        </label>
        {errores.consentimiento ? <p id="e-consentimiento" className="mt-1 text-[0.92rem] font-semibold text-[#ffd9cf]">{errores.consentimiento}</p> : null}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={estado === "enviando"} className="btn btn-invertido btn-lg w-full sm:w-auto" data-evento="form_submit_click">
          {estado === "enviando" ? "Enviando…" : "Pedí una demo"}
        </button>
        <div id="form-estado" role="status" aria-live="polite" className="mt-4 text-[1rem]">
          {estado === "ok" ? <p>Listo. Te respondemos en un día hábil.{enlaceEmail ? <> Si no se abrió tu app de mensajes o de correo, escribinos a {enlaceEmail}.</> : null}</p> : null}
          {estado === "error" ? <p className="font-semibold text-[#ffd9cf]">No pudimos enviar tu consulta. Probá de nuevo en un rato{enlaceEmail ? <> o escribinos a {enlaceEmail}</> : null}.</p> : null}
          {estado === "sin-destino" ? <p className="font-semibold text-[#ffd9cf]">El formulario todavía no está habilitado. Tu consulta no se envió.</p> : null}
        </div>
      </div>
    </form>
  );
}
