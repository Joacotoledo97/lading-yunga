import type { MetadataRoute } from "next";
import { sitio } from "@/contenido/sitio";

export const dynamic = "force-static";

// Buscadores y rastreadores de respuesta de IA: permitidos. Los de entrenamiento se pueden bloquear con
// NEXT_PUBLIC_BLOQUEAR_ENTRENAMIENTO_IA=1. Confirmar los nombres vigentes en la documentación de cada proveedor.
export default function robots(): MetadataRoute.Robots {
  const reglas: MetadataRoute.Robots["rules"] = [
    { userAgent: "*", allow: "/", disallow: ["/gracias/"] },
    { userAgent: ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"], allow: "/" },
  ];
  if (sitio.bloquearEntrenamientoIA) {
    reglas.push({ userAgent: ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"], disallow: "/" });
  }
  return { rules: reglas, sitemap: `${sitio.url}/sitemap.xml`, host: sitio.url };
}
