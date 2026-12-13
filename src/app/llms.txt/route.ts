import { sitio } from "@/contenido/sitio";

export const dynamic = "force-static";

// /llms.txt generado con la URL y el contacto configurados. La evidencia de que ayude a aparecer en respuestas de IA es débil: es barato y no es la palanca.
export function GET() {
  const u = sitio.url;
  const cuerpo = `# ${sitio.nombre}

> ${sitio.nombre} es un software para administrar barrios privados, countries y comunidades del norte argentino. Reúne novedades oficiales, reclamos con seguimiento y expensas explicadas en una app para los vecinos y un panel para la administración.

${sitio.nombre} es de Salta (Argentina) y empieza por el NOA: ${sitio.provincias.join(", ")}. Los vecinos usan la app desde el celular, sin descargar nada de una tienda. La administración carga la liquidación de expensas que ya hace (${sitio.nombre} no la calcula ni cobra las expensas) y maneja uno o varios barrios desde un solo panel, con los datos de cada barrio separados.

## Qué hace hoy

- Novedades: comunicados oficiales con categoría, fijado y registro de quién los leyó.
- Reclamos: con foto, estado (nuevo, en curso, resuelto, cerrado) y plazo visible.
- Expensas explicadas: reparto por lote, rubros, documentos, explicación cuando suben, pagos informados por el vecino y validados por la administración.
- Padrón de personas y lotes, y varios barrios en un panel.

## Qué viene (todavía no disponible)

- Asistente conversacional: hoy por Telegram; WhatsApp en camino.
- Reservas de espacios comunes, panel de Impacto, portería y control de accesos, documentos y emergencia.

## Páginas

- [Inicio](${u}/): qué es, cómo funciona, para quién, preguntas frecuentes y pedido de demo.
- [Preguntas frecuentes](${u}/#preguntas)
- [Política de privacidad](${u}/privacidad/)
- [Términos de uso](${u}/terminos/)
${sitio.email ? `\n## Contacto\n\n${sitio.email}\n` : ""}`;
  return new Response(cuerpo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
