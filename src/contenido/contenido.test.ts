import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { modulos } from "./modulos.ts";
import { faq } from "./faq.ts";
import { grafoJsonLd } from "../seo/json-ld.ts";

const raiz = join(import.meta.dirname, "..");

function archivos(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? archivos(p) : /\.(tsx?|css)$/.test(n) && !n.endsWith(".test.ts") ? [p] : [];
  });
}

test("solo lo que está listo aparece en «Hoy»; el resto es «En camino» o «Próximamente»", () => {
  for (const m of modulos) {
    assert.equal(m.hoy, m.estado === "listo", `${m.id}: estado ${m.estado} pero hoy=${m.hoy}`);
  }
});

test("la FAQ tiene entre 10 y 12 preguntas con respuestas cortas", () => {
  assert.ok(faq.length >= 10 && faq.length <= 12);
  for (const f of faq) {
    const palabras = f.a.split(/\s+/).length;
    assert.ok(palabras <= 70, `«${f.q}» tiene ${palabras} palabras`);
  }
});

test("el JSON-LD sale de la misma FAQ y no inventa precios ni reseñas", () => {
  const grafo = grafoJsonLd();
  const texto = JSON.stringify(grafo);
  const pagina = grafo["@graph"].find((n) => n["@type"] === "FAQPage") as { mainEntity: { name: string }[] };
  assert.deepEqual(pagina.mainEntity.map((q) => q.name), faq.map((f) => f.q));
  for (const prohibido of ["aggregateRating", "\"offers\"", "\"review\"", "LocalBusiness"]) {
    assert.ok(!texto.includes(prohibido), `no debería incluir ${prohibido}`);
  }
});

test("el texto no usa las palabras prohibidas del tono de la marca", () => {
  const prohibidas = [/soluci[oó]n integral/i, /revolucionari/i, /innovador/i, /\bpotente\b/i, /de punta/i, /sinergia/i, /plataforma 360/i, /\busted\b/i, /inteligencia artificial/i];
  for (const f of archivos(raiz)) {
    const t = readFileSync(f, "utf8");
    for (const re of prohibidas) assert.ok(!re.test(t), `${f} contiene ${re}`);
  }
});

test("no hay gradientes ni efectos de vidrio en los estilos", () => {
  for (const f of archivos(raiz)) {
    const t = readFileSync(f, "utf8");
    assert.ok(!/linear-gradient|radial-gradient|backdrop-filter|backdrop-blur-(sm|md|lg|xl)/.test(t), `${f} usa un gradiente o un desenfoque`);
  }
});
