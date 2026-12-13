import { sitio } from "@/contenido/sitio";

export const dynamic = "force-static";

export function GET() {
  const contacto = sitio.email ? `\n\n## Contacto\n\n${sitio.email}` : "";
  return new Response(`# Yunga

> Yunga es un software para administrar barrios privados, countries y comunidades del norte argentino. Reúne novedades oficiales, reclamos con seguimiento y expensas explicadas en una app para los vecinos y un panel para la administración.

Yunga es de Salta (Argentina) y empieza por el NOA: Salta, Tucumán y Córdoba. Los vecinos usan la app desde el celular, sin descargar nada de una tienda. La administración carga la liquidación de expensas que ya hace (Yunga no la calcula ni cobra las expensas) y maneja uno o varios barrios desde un solo panel, con los datos de cada barrio separados.

## Qué hace hoy

- Novedades: comunicados oficiales con categoría, fijado y registro de quién los leyó.
- Reclamos: con foto, estado (nuevo, en curso, resuelto, cerrado) y plazo visible.
- Expensas explicadas: reparto por lote, rubros, documentos, explicación cuando suben, pagos informados por el vecino y validados por la administración.
- Padrón de personas y lotes, y varios barrios en un panel.

## Qué viene (todavía no disponible)

- Asistente conversacional: hoy por Telegram; WhatsApp en camino.
- Reservas de espacios comunes, panel de Impacto, portería y control de accesos, documentos y emergencia.

## Páginas

- [Inicio](${sitio.url}/): qué es, cómo funciona, para quién, preguntas frecuentes y pedido de demo.
- [Preguntas frecuentes](${sitio.url}/#preguntas)
- [Política de privacidad](${sitio.url}/privacidad/)
- [Términos de uso](${sitio.url}/terminos/)${contacto}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
