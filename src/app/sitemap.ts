import type { MetadataRoute } from "next";
import { sitio } from "@/contenido/sitio";

export const dynamic = "force-static";

// lastModified: fecha real del último cambio de contenido (actualizala cuando cambie la página).
const ULTIMA_ACTUALIZACION = "2026-12-13";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${sitio.url}/`, lastModified: ULTIMA_ACTUALIZACION },
    { url: `${sitio.url}/privacidad/`, lastModified: ULTIMA_ACTUALIZACION },
    { url: `${sitio.url}/terminos/`, lastModified: ULTIMA_ACTUALIZACION },
  ];
}
