import type { MetadataRoute } from "next";
import { sitio } from "@/contenido/sitio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${sitio.url}/`, lastModified: sitio.ultimaActualizacion },
    { url: `${sitio.url}/privacidad/`, lastModified: sitio.ultimaActualizacion },
    { url: `${sitio.url}/terminos/`, lastModified: sitio.ultimaActualizacion },
  ];
}
