import type { Metadata, Viewport } from "next";
import "./globals.css";
import { bricolage, hanken } from "@/tema/fuentes";
import { metadatosBase } from "@/seo/metadatos";
import { Animaciones } from "@/componentes/Animaciones";
import { sitio } from "@/contenido/sitio";

export const metadata: Metadata = metadatosBase;
export const viewport: Viewport = { themeColor: "#F1E9DB", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${bricolage.variable} ${hanken.variable}`}>
      <head>
        {/* Marca que hay JavaScript: sin esto todo el contenido se ve igual (mejora progresiva). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-action focus:px-4 focus:py-3 focus:text-surface">
          Saltar al contenido
        </a>
        {children}
        <Animaciones />
        {sitio.plausibleDominio ? (
          <script defer data-domain={sitio.plausibleDominio} src={sitio.plausibleScript} />
        ) : null}
      </body>
    </html>
  );
}
