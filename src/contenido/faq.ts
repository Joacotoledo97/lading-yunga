// Fuente única de las preguntas frecuentes: la sección visible y el JSON-LD salen de acá.

export type Pregunta = { q: string; a: string };

export const faq: Pregunta[] = [
  {
    q: "¿Qué es Yunga?",
    a: "Yunga es un software para administrar barrios privados, countries y comunidades. Reúne novedades oficiales, reclamos con seguimiento y expensas explicadas en una app para los vecinos y un panel para la administración.",
  },
  {
    q: "¿Yunga reemplaza a mi contador o a mi sistema de liquidación?",
    a: "No. Vos cargás la liquidación que ya hacés. Yunga la reparte por lote, la muestra con sus rubros y la hace entendible para los vecinos.",
  },
  {
    q: "¿Los vecinos tienen que descargar una app?",
    a: "No de una tienda. Cada vecino entra con un link personal y puede sumar Yunga a la pantalla de inicio del celular, como cualquier app.",
  },
  {
    q: "¿Sirve para una administración que gestiona varios barrios?",
    a: "Sí. Los manejás desde un solo panel y los datos de cada barrio quedan separados de los de los demás.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Cobramos por lote, así que depende del tamaño de tu barrio. En la demo armamos una propuesta con tus números, sin cargos escondidos.",
  },
  {
    q: "¿Cuánto tarda en arrancar mi barrio?",
    a: "Con el padrón y la última liquidación, en pocos días. El plazo exacto lo confirmamos en la demo.",
  },
  {
    q: "¿Se pueden pagar las expensas desde la app?",
    a: "Todavía no. Hoy el vecino informa su pago y la administración lo valida. El cobro online no está disponible y no vamos a prometerlo antes de tenerlo.",
  },
  {
    q: "¿Funciona por WhatsApp?",
    a: "El asistente conversacional funciona hoy por Telegram. WhatsApp está en camino y no te damos fecha hasta confirmarla.",
  },
  {
    q: "¿Qué pasa con los datos de mi barrio?",
    a: "Los datos de cada barrio están separados de los de los demás y el acceso se hace del lado del servidor. En la demo te mostramos el detalle.",
  },
  {
    q: "¿Tiene control de accesos o portería?",
    a: "Todavía no. Está en nuestra hoja de ruta, pero no te prometemos fechas que no podemos cumplir.",
  },
  {
    q: "¿Para qué tamaño de barrio sirve?",
    a: "Desde barrios chicos de unas decenas de lotes hasta barrios de varios cientos. Armamos las demos con barrios de 38 a 200 lotes.",
  },
  {
    q: "¿Dónde están y en qué provincias trabajan?",
    a: "Somos de Salta y empezamos por el norte argentino: Salta, Tucumán y Córdoba.",
  },
];
