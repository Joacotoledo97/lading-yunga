import type { Metadata } from "next";
import { sitio, ruta } from "@/contenido/sitio";

export const titulo = "Yunga · Software para barrios privados y countries";
export const descripcion =
  "Software para administrar barrios privados y countries del NOA: avisos oficiales, reclamos con seguimiento y expensas explicadas. Pedí una demo en Salta.";

export const metadatosBase: Metadata = {
  metadataBase: new URL(sitio.url),
  title: titulo,
  description: descripcion,
  applicationName: "Yunga",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Yunga",
    url: sitio.url + "/",
    title: titulo,
    description:
      "El barrio, ordenado. Avisos, reclamos y expensas en una app que los vecinos ya saben usar.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Yunga: el barrio, ordenado." }],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description:
      "El barrio, ordenado. Avisos, reclamos y expensas en una app que los vecinos ya saben usar.",
    images: ["/og.png"],
  },
  icons: {
    icon: [{ url: ruta("/isotipo.svg"), type: "image/svg+xml" }, { url: ruta("/icon-192.png"), sizes: "192x192", type: "image/png" }],
    apple: [{ url: ruta("/apple-touch-icon.png"), sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
  verification: {
    ...(sitio.verificacionGoogle ? { google: sitio.verificacionGoogle } : {}),
    ...(sitio.verificacionBing ? { other: { "msvalidate.01": sitio.verificacionBing } } : {}),
  },
  formatDetection: { telephone: false },
};
