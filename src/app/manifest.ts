import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yunga",
    short_name: "Yunga",
    description: "Software para barrios privados y countries.",
    start_url: "/",
    display: "browser",
    background_color: "#F1E9DB",
    theme_color: "#386349",
    lang: "es-AR",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
