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
| Nombre, dominio, email, WhatsApp, endpoint del formulario | `src/contenido/sitio.ts` (o variables `NEXT_PUBLIC_*`, ver abajo) |
| Estado de cada módulo (Listo / En camino / Próximamente) | `src/contenido/modulos.ts` |
| Preguntas frecuentes (visibles y JSON-LD salen de acá) | `src/contenido/faq.ts` |
| Textos de cada sección | `src/componentes/secciones/*.tsx` |
| Maquetas del producto (HTML/CSS con datos de ejemplo) | `src/componentes/maquetas/` |
| Colores y estilos | `src/app/globals.css` (tokens de «Helecho y lino») |
| Fuentes | `src/tema/fuentes.ts` (Bricolage Grotesque y Hanken Grotesk, provisionales) |
| JSON-LD | `src/seo/json-ld.ts` |
| robots, sitemap, manifest | `src/app/robots.ts`, `sitemap.ts`, `manifest.ts` |
| `llms.txt` | `public/llms.txt` |

Variables de entorno (se definen al compilar, ninguna es secreta):

- `NEXT_PUBLIC_SITE_URL`: por defecto `https://yunga.com.ar`.
- `NEXT_PUBLIC_WHATSAPP`: número de la empresa con código de país y sin signos (por ejemplo `5493870000000`). Mientras esté vacío se ve el marcador `[PENDIENTE]`.
- `NEXT_PUBLIC_FORM_ENDPOINT`: URL de un servicio que reciba el formulario por POST (JSON). Vacío: el formulario abre WhatsApp (si hay número) o el correo con el mensaje armado.
- `NEXT_PUBLIC_OCULTAR_PENDIENTES=1`: oculta los marcadores `[PENDIENTE]` visibles cuando todo esté cerrado.

## Publicar en GitHub Pages con yunga.com.ar

1. Hacé de esta carpeta (`sitio/`) la raíz de un repositorio, o copiá su contenido a uno. El flujo `.github/workflows/pages.yml` compila y publica en cada push a `main`.
2. En GitHub: Settings, Pages, Source: GitHub Actions. En Custom domain: `yunga.com.ar` y activar «Enforce HTTPS».
3. En el DNS del dominio: registros `A` del apex hacia las IP de GitHub Pages y un `CNAME` de `www` hacia `<usuario>.github.io` (confirmá las IP vigentes en la documentación de GitHub).
4. `public/CNAME` ya trae el dominio.
5. Las variables `NEXT_PUBLIC_*` se cargan en Settings, Secrets and variables, Actions, pestaña Variables; el flujo las pasa al compilar.

Sin dominio propio también funciona en `usuario.github.io/repo`: el flujo toma de GitHub Pages el prefijo y la URL. Los enlaces absolutos se escriben con `ruta()` (`src/contenido/sitio.ts`).

## Imágenes generadas

`scripts/generar-imagenes.mjs` (íconos, logo PNG y portada para redes `og.png`) y `scripts/generar-topografia.mjs` (curvas de nivel del cierre y el pie). El primero necesita Playwright instalado. Los resultados ya están en `public/`.

## Licencia

Todos los derechos reservados. El código y el contenido de este repositorio no se pueden reutilizar sin permiso.
