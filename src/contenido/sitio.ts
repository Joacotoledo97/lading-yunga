// Datos del sitio en un solo lugar. Lo que falta definir queda como marcador visible
// (ver componentes/ui/Pendiente.tsx) hasta que el equipo lo cierre.

export const sitio = {
  nombre: "Yunga",
  // En GitHub Actions la completa GitHub Pages (con o sin dominio propio).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  descripcionCorta:
    "Software para administrar barrios privados, countries y comunidades del norte argentino.",
  // Email de contacto genérico (sin datos de personas). Vacío = pendiente.
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  // Razón social para el pie. Vacío = pendiente.
  razonSocial: process.env.NEXT_PUBLIC_RAZON_SOCIAL || "",
  // Número de WhatsApp de la empresa, solo dígitos con código de país (ej. 5493870000000).
  // Vacío = pendiente: el sitio muestra el marcador y el formulario cae a email.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  // Servicio externo que recibe el formulario (Formspree, Web3Forms, Apps Script...). Vacío = pendiente.
  formularioEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  // Ocultar los marcadores [PENDIENTE] visibles cuando todo esté cerrado.
  ocultarPendientes: process.env.NEXT_PUBLIC_OCULTAR_PENDIENTES === "1",
  anio: 2026,
  provincias: ["Salta", "Tucumán", "Córdoba"],
} as const;

// Antepone el prefijo de publicación a las rutas absolutas (vacío en un dominio propio).
export const ruta = (camino: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${camino}`;

export const linkWhatsapp = (mensaje: string) =>
  sitio.whatsapp
    ? `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`
    : "";

export const MENSAJE_DEMO = "Hola, quiero ver una demo de Yunga para mi barrio.";
