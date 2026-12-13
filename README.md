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
| Nombre, URL, email, WhatsApp, formulario, razón social, medición | Variables de GitHub (ver abajo); los valores por defecto están en `src/contenido/sitio.ts` |
| Estado de cada módulo (Listo / En camino / Próximamente) | `src/contenido/modulos.ts` |
| Preguntas frecuentes (visibles y JSON-LD salen de acá) | `src/contenido/faq.ts` |
| Textos de cada sección | `src/componentes/secciones/*.tsx` |
| Maquetas del producto (HTML/CSS con datos de ejemplo) | `src/componentes/maquetas/` |
| Colores y estilos | `src/app/globals.css` (tokens de «Helecho y lino») |
| Fuentes | `src/tema/fuentes.ts` (Bricolage Grotesque y Hanken Grotesk, provisionales) |
| JSON-LD | `src/seo/json-ld.ts` |
| robots, sitemap, manifest | `src/app/robots.ts`, `sitemap.ts`, `manifest.ts` |
| `llms.txt` | `src/app/llms.txt/route.ts` (se genera con las variables) |

## Variables de configuración

Todo lo que cambia de un entorno a otro se configura con **variables de GitHub** (Settings, Secrets and variables, Actions, pestaña **Variables**, botón «New repository variable»). Ninguna es secreta: terminan en el HTML público. Todas son opcionales; las que faltan muestran un marcador `[PENDIENTE]` o usan el valor por defecto. Después de cambiar una variable hay que volver a correr el flujo «Publicar landing» (Actions, Run workflow). Para probar en tu máquina, copiá `.env.example` a `.env.local`.

| Variable | Para qué | Por defecto |
|---|---|---|
| `NEXT_PUBLIC_SITE_NAME` | Nombre que se muestra en los textos generados y en el JSON-LD | Yunga |
| `NEXT_PUBLIC_SITE_URL` | URL pública. Forzala solo si hace falta: GitHub Pages la entrega solo (dominio propio o `usuario.github.io/repo`) | la de GitHub Pages |
| `NEXT_PUBLIC_EMAIL` | Email de contacto (pie, cierre, privacidad, `llms.txt`, JSON-LD y plan B del formulario) | vacío: marcador pendiente |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp de la empresa, con código de país y sin signos (por ejemplo `5493870000000`) | vacío: marcador pendiente |
| `NEXT_PUBLIC_FORM_ENDPOINT` | URL de un servicio que reciba el formulario por POST (JSON), por ejemplo Formspree o Web3Forms | vacío: abre WhatsApp o el correo |
| `NEXT_PUBLIC_RAZON_SOCIAL` | Razón social del pie de página | vacío: «Yunga» y marcador pendiente |
| `NEXT_PUBLIC_PROVINCIAS` | Provincias de cobertura, separadas por coma (`llms.txt` y JSON-LD) | Salta,Tucumán,Córdoba |
| `NEXT_PUBLIC_SOCIAL_URLS` | Perfiles oficiales separados por coma (JSON-LD `sameAs`) | vacío |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Activa la medición de Plausible (sin cookies); es el dominio cargado en Plausible | vacío: sin medición |
| `NEXT_PUBLIC_PLAUSIBLE_SRC` | URL del script si usás tu propio servidor de Plausible | script oficial |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION` | Código de verificación de Google Search Console | vacío |
| `NEXT_PUBLIC_BING_VERIFICATION` | Código de verificación de Bing Webmaster Tools | vacío |
| `NEXT_PUBLIC_BLOQUEAR_ENTRENAMIENTO_IA` | `1` pide a los rastreadores de entrenamiento de IA que no usen el sitio | vacío: permitidos |
| `NEXT_PUBLIC_ULTIMA_ACTUALIZACION` | Fecha del último cambio de contenido (AAAA-MM-DD) para el sitemap | 2026-12-13 |
| `NEXT_PUBLIC_OCULTAR_PENDIENTES` | `1` oculta los marcadores `[PENDIENTE]` cuando todo esté cerrado | vacío: se ven |

Lo que no es una variable (textos, estado de los módulos, preguntas frecuentes) se edita en el código, ver la tabla de arriba.

## Publicar en GitHub Pages

1. En GitHub: Settings, Pages, Source: **GitHub Actions**.
2. El flujo `.github/workflows/pages.yml` compila y publica en cada push a `main`. Sin dominio propio queda en `https://<usuario>.github.io/<repo>/` y toma solo el prefijo y la URL.
3. Con un dominio propio: en Settings, Pages, Custom domain, y en el DNS los registros que indique GitHub (apex con registros `A` o `www` con `CNAME`). El flujo toma la URL nueva sin cambiar nada. Antes de configurarlo, confirmá que el dominio es tuyo.
4. Los enlaces absolutos se escriben con `ruta()` (`src/contenido/sitio.ts`) para que funcionen con y sin prefijo.

## Imágenes generadas

`scripts/generar-imagenes.mjs` (íconos, logo PNG y portada para redes `og.png`) y `scripts/generar-topografia.mjs` (curvas de nivel del cierre y el pie). El primero necesita Playwright instalado. Los resultados ya están en `public/`.

## Licencia

Todos los derechos reservados. El código y el contenido de este repositorio no se pueden reutilizar sin permiso.
