// Genera las curvas de nivel estáticas (cierre y pie) como SVG livianos. Mismo algoritmo que ui/Topografia.tsx.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const pub = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

function contorno(cx, cy, r, s, k) {
  const n = 36, pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const ruido = Math.sin(a * 2 + s) * 0.1 + Math.sin(a * 3 - s * 1.7 + k * 0.4) * 0.07 + Math.sin(a * 5 + s * 0.6) * 0.035;
    const rr = r * (1 + ruido);
    pts.push([cx + Math.cos(a) * rr * 1.25, cy + Math.sin(a) * rr * 0.85]);
  }
  let d = `M${pts[0][0].toFixed(0)} ${pts[0][1].toFixed(0)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(0)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(0)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(0)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(0)} ${p2[0].toFixed(0)} ${p2[1].toFixed(0)}`;
  }
  return d + "Z";
}
function topo(nombre, anillos, semilla, color, opacidad) {
  const cx = 600 + semilla * 18, cy = 360 - semilla * 10;
  const paths = Array.from({ length: anillos }, (_, i) => `<path d="${contorno(cx, cy, 40 + i * 34, semilla, i)}"/>`).join("");
  writeFileSync(join(pub, nombre), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" fill="none" stroke="${color}" stroke-opacity="${opacidad}" stroke-width="1">${paths}</svg>`);
}
topo("topo-cierre.svg", 13, 4, "#FCF8EF", 0.2);
topo("topo-pie.svg", 9, 7, "#386349", 0.13);
