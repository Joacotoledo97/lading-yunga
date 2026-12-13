import type { MetadataRoute } from "next";
import { sitio } from "@/contenido/sitio";

export const dynamic = "force-static";

// Buscadores y rastreadores de respuesta de IA: permitidos. Los de entrenamiento quedan permitidos
// por ahora [PENDIENTE: decisión del equipo]. Confirmar nombres vigentes en la documentación de cada proveedor.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/gracias/"] },
      { userAgent: ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"], allow: "/" },
    ],
    sitemap: `${sitio.url}/sitemap.xml`,
    host: sitio.url,
  };
}
