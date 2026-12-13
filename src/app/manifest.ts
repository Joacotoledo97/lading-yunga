import { ruta } from "@/contenido/sitio";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yunga",
    short_name: "Yunga",
    description: "Software para barrios privados y countries.",
    start_url: ruta("/"),
    display: "browser",
    background_color: "#F1E9DB",
    theme_color: "#386349",
    lang: "es-AR",
    icons: [
      { src: ruta("/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: ruta("/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
