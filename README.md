# Landing de Yunga

Sitio informativo de una sola página (más privacidad, términos, gracias y 404) para presentar Yunga. Next.js 16 con exportación estática: el resultado es la carpeta `out/`, que se puede publicar en GitHub Pages o en cualquier hosting estático.

## Correr y compilar

```bash
npm install
npm run dev          # desarrollo en http://localhost:3000
npm run typecheck    # tipos
npm test             # pruebas de contenido (módulos, FAQ, JSON-LD, tono)
npm run build        # genera out/
npx serve out        # ver el resultado exportado
```

Requiere Node 22 o más. Antes de tocar nada de Next, leé la guía que trae `node_modules/next/dist/docs/` (Next 16 cambió APIs).

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Email, WhatsApp, razón social, endpoint del formulario | Variables `NEXT_PUBLIC_*` (ver abajo); se leen en `src/contenido/sitio.ts` |
| Estado de cada módulo (Listo / En camino / Próximamente) | `src/contenido/modulos.ts` |
| Preguntas frecuentes (visibles y JSON-LD salen de acá) | `src/contenido/faq.ts` |
| Textos de cada sección | `src/componentes/secciones/*.tsx` |
| Maquetas del producto (HTML/CSS con datos de ejemplo) | `src/componentes/maquetas/` |
| Colores y estilos | `src/app/globals.css` (tokens de «Helecho y lino») |
| Fuentes | `src/tema/fuentes.ts` (Bricolage Grotesque y Hanken Grotesk, provisionales) |
| JSON-LD | `src/seo/json-ld.ts` |
| robots, sitemap, manifest | `src/app/robots.ts`, `sitemap.ts`, `manifest.ts` |
| `llms.txt` | `src/app/llms.txt/route.ts` |

Variables de entorno (se definen al compilar, ninguna es secreta). En tu máquina van en `.env.local` (ver `.env.example`); en GitHub, en Settings, Secrets and variables, Actions, pestaña **Variables**. Después de cambiar una, hay que volver a correr «Publicar landing» desde Actions.

| Variable | Para qué | Si está vacía |
|---|---|---|
| `NEXT_PUBLIC_EMAIL` | Email de contacto | Marcador `[PENDIENTE]` |
| `NEXT_PUBLIC_WHATSAPP` | Número con código de país, sin signos (`5493870000000`) | Marcador `[PENDIENTE]` |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Servicio que recibe el formulario por POST (JSON) | El formulario abre WhatsApp o el correo; sin ninguno, avisa que no está habilitado |
| `NEXT_PUBLIC_RAZON_SOCIAL` | Nombre legal en el pie | «Yunga» y marcador `[PENDIENTE]` |
| `NEXT_PUBLIC_OCULTAR_PENDIENTES` | `1` oculta los marcadores `[PENDIENTE]` | Se ven |

`NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_BASE_PATH` no se cargan a mano: el flujo las toma de GitHub Pages.

## Publicar en GitHub Pages

1. El flujo `.github/workflows/pages.yml` compila y publica en cada push a `main`.
2. En GitHub: Settings, Pages, Source: GitHub Actions.
3. Dominio propio (opcional): cargalo en Settings, Pages, Custom domain, activá «Enforce HTTPS» y apuntá el DNS según la documentación de GitHub.

Sin dominio propio funciona en `usuario.github.io/repo`. Los enlaces absolutos se escriben con `ruta()` (`src/contenido/sitio.ts`).

## Imágenes generadas

`scripts/generar-imagenes.mjs` (íconos, logo PNG y portada para redes `og.png`) y `scripts/generar-topografia.mjs` (curvas de nivel del cierre y el pie). El primero necesita Playwright instalado. Los resultados ya están en `public/`.

## Licencia

Todos los derechos reservados. El código y el contenido de este repositorio no se pueden reutilizar sin permiso.
