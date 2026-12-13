// Genera los PNG que no se pueden dejar como SVG (íconos, logo y portada para redes) a partir de los archivos de marca.
// Uso: node scripts/generar-imagenes.mjs   (requiere Playwright instalado)
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = (f) => join(raiz, "public", f);
const svg = (f) => readFileSync(pub(f), "utf8");
const b64 = (f) => readFileSync(join(raiz, "src/fuentes", f)).toString("base64");

function contorno(cx, cy, r, s, k) {
  const n = 72, pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const ruido = Math.sin(a * 2 + s) * 0.1 + Math.sin(a * 3 - s * 1.7 + k * 0.4) * 0.07 + Math.sin(a * 5 + s * 0.6) * 0.035;
    const rr = r * (1 + ruido);
    pts.push([cx + Math.cos(a) * rr * 1.25, cy + Math.sin(a) * rr * 0.85]);
  }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}

const navegador = await chromium.launch();
async function png(html, w, h, salida, transparente = false) {
  const pagina = await navegador.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await pagina.setContent(html);
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.screenshot({ path: pub(salida), omitBackground: transparente });
  await pagina.close();
}
const img = (f, w, h) => `<img src="data:image/svg+xml;base64,${Buffer.from(svg(f)).toString("base64")}" width="${w}" height="${h}">`;

// Íconos de app
for (const [t, nombre] of [[192, "icon-192.png"], [512, "icon-512.png"]]) {
  await png(`<body style="margin:0;background:transparent">${img("icon.svg", t, t)}</body>`, t, t, nombre, true);
}
// iOS recorta solo: cuadrado a sangre
const sangre = `<body style="margin:0;background:#386349;width:180px;height:180px;display:grid;place-items:center"><div style="width:126px;height:126px">${img("isotipo-crema.svg", 126, 126)}</div></body>`;
await png(sangre, 180, 180, "apple-touch-icon.png");
// Logo horizontal
await png(`<body style="margin:0;background:transparent">${img("logo-yunga.svg", 608, 128)}</body>`, 608, 128, "logo-yunga.png", true);

// Portada para redes 1200x630
const trazos = Array.from({ length: 15 }, (_, i) => `<path d="${contorno(880, 330, 40 + i * 34, 1.4, i)}"/>`).join("");
const og = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:B;src:url(data:font/woff2;base64,${b64("bricolage.woff2")}) format("woff2");font-weight:200 800}
@font-face{font-family:H;src:url(data:font/woff2;base64,${b64("hanken.woff2")}) format("woff2");font-weight:100 900}
body{margin:0;width:1200px;height:630px;background:#F1E9DB;position:relative;overflow:hidden;font-family:H}
svg.t{position:absolute;inset:0}svg.t path{fill:none;stroke:#386349;stroke-width:1.2;opacity:.28}
.c{position:absolute;left:72px;top:64px;right:72px;bottom:64px;display:flex;flex-direction:column;justify-content:space-between}
.e{font-weight:600;font-size:21px;letter-spacing:.14em;text-transform:uppercase;color:#4A554D}
h1{font-family:B;font-weight:700;font-size:132px;line-height:.98;letter-spacing:-0.035em;margin:0;color:#222C25;max-width:760px}
.p{font-size:30px;color:#4A554D;max-width:700px;line-height:1.35;margin-top:22px}
</style><body>
<svg class="t" viewBox="0 0 1200 630" preserveAspectRatio="xMidYMid slice">${trazos}</svg>
<div class="c"><div>${img("logo-yunga.svg", 190, 40)}</div>
<div><h1>El barrio, ordenado.</h1><div class="p">Avisos, reclamos y expensas para barrios privados y countries del NOA.</div></div>
<div class="e">Software para barrios privados · Salta · Tucumán · Córdoba</div></div></body>`;
await png(og, 1200, 630, "og.png");
await navegador.close();
console.log("listo");
