import type { NextConfig } from "next";

// Sitio estático exportado (carpeta `out/`) para GitHub Pages u otro hosting estático.
// Funciona en la raíz de un dominio propio o bajo usuario.github.io/repo (NEXT_PUBLIC_BASE_PATH).
// Los enlaces y archivos absolutos se escriben con ruta() de src/contenido/sitio.ts.

// En GitHub Pages sin dominio propio el sitio vive en /<repo>/: el flujo de publicación pasa ese prefijo.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  basePath,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
