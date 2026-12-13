import type { NextConfig } from "next";

// Sitio estático exportado (carpeta `out/`) para GitHub Pages u otro hosting estático.
// Pensado para el dominio propio (yunga.com.ar), que se sirve desde la raíz. No hay basePath: si se publicara
// en usuario.github.io/repo, hay que agregarlo acá y cambiar los enlaces absolutos (/logo-yunga.svg, /privacidad/...).

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
