// Datos del sitio en un solo lugar. Casi todo se configura con variables de GitHub (Settings, Secrets and variables,
// Actions, pestaña Variables), todas con el prefijo NEXT_PUBLIC_ (no son secretas: terminan en el HTML público).
// Lo que falta definir queda como marcador visible (ver componentes/ui/Pendiente.tsx).
// Next solo reemplaza las referencias escritas literalmente como process.env.NEXT_PUBLIC_X: no las armes dinámicamente.

const lista = (v?: string) => (v ?? "").split(",").map((s) => s.trim()).filter(Boolean);

export const sitio = {
  nombre: process.env.NEXT_PUBLIC_SITE_NAME || "Yunga",
  // En GitHub Actions la URL sale de GitHub Pages (dominio propio o github.io); acá se puede forzar.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  descripcionCorta:
    "Software para administrar barrios privados, countries y comunidades del norte argentino.",
  // Contacto genérico (sin datos de personas). Vacío = marcador [PENDIENTE] visible.
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  // Número de WhatsApp de la empresa, solo dígitos con código de país (ej. 5493870000000). Vacío = pendiente.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/\D/g, ""),
  // Servicio externo que recibe el formulario (Formspree, Web3Forms, Apps Script...). Vacío = WhatsApp o correo.
  formularioEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  // Razón social para el pie de página. Vacío = «Yunga» y un marcador pendiente.
  razonSocial: process.env.NEXT_PUBLIC_RAZON_SOCIAL || "",
  // Provincias donde trabajamos (separadas por coma).
  provincias: lista(process.env.NEXT_PUBLIC_PROVINCIAS || "Salta,Tucumán,Córdoba"),
  // Perfiles oficiales (LinkedIn, Instagram...) separados por coma: van en sameAs del JSON-LD.
  perfiles: lista(process.env.NEXT_PUBLIC_SOCIAL_URLS),
  // Medición sin cookies con Plausible: dominio configurado en Plausible y, si usás otro servidor, la URL del script.
  plausibleDominio: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "",
  plausibleScript: process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js",
  // Códigos de verificación de Google Search Console y Bing Webmaster Tools.
  verificacionGoogle: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || "",
  verificacionBing: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
  // «1» pide a los rastreadores de entrenamiento de IA que no usen el sitio (no afecta a buscadores ni a respuestas de IA).
  bloquearEntrenamientoIA: process.env.NEXT_PUBLIC_BLOQUEAR_ENTRENAMIENTO_IA === "1",
  // Fecha del último cambio de contenido para el sitemap (AAAA-MM-DD).
  ultimaActualizacion: process.env.NEXT_PUBLIC_ULTIMA_ACTUALIZACION || "2026-12-13",
  // «1» oculta los marcadores [PENDIENTE] visibles cuando todo esté cerrado.
  ocultarPendientes: process.env.NEXT_PUBLIC_OCULTAR_PENDIENTES === "1",
  anio: new Date().getFullYear(),
} as const;

// Antepone el prefijo de publicación a las rutas absolutas (vacío en un dominio propio).
export const ruta = (camino: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${camino}`;

export const linkWhatsapp = (mensaje: string) =>
  sitio.whatsapp
    ? `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`
    : "";

export const MENSAJE_DEMO = `Hola, quiero ver una demo de ${sitio.nombre} para mi barrio.`;
