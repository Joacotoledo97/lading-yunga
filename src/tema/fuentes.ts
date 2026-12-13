// Las dos fuentes de la marca (PROVISIONAL(yunga-brand), como en el producto). Cambiar una fuente = tocar este archivo.
// Autoalojadas (paquetes fontsource), sin pedir nada a servidores de terceros.
import localFont from "next/font/local";

export const bricolage = localFont({
  src: "../fuentes/bricolage.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const hanken = localFont({
  src: "../fuentes/hanken.woff2",
  variable: "--font-hanken",
  weight: "100 900",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
});
