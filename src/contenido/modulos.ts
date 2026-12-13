// Estado de cada módulo. Contrastar con src/core/modulos.ts del repo del producto
// (trovaletti/durin-gates, rama develop) antes de publicar.

export type Estado = "listo" | "en-camino" | "proximamente";

export const etiquetaEstado: Record<Estado, string> = {
  listo: "Listo",
  "en-camino": "En camino",
  proximamente: "Próximamente",
};

export type Modulo = { id: string; nombre: string; estado: Estado; hoy: boolean };

export const modulos: Modulo[] = [
  { id: "novedades", nombre: "Novedades con registro de lectura", estado: "listo", hoy: true },
  { id: "reclamos", nombre: "Reclamos con estado y plazo", estado: "listo", hoy: true },
  { id: "expensas", nombre: "Expensas explicadas", estado: "listo", hoy: true },
  { id: "padron", nombre: "Padrón de personas y lotes", estado: "listo", hoy: true },
  { id: "multibarrio", nombre: "Varios barrios en un panel", estado: "listo", hoy: true },
  { id: "asistente", nombre: "Asistente por Telegram y WhatsApp", estado: "en-camino", hoy: false },
  { id: "reservas", nombre: "Reservas de espacios comunes", estado: "proximamente", hoy: false },
  { id: "impacto", nombre: "Panel de Impacto", estado: "proximamente", hoy: false },
  { id: "porteria", nombre: "Portería y control de accesos", estado: "proximamente", hoy: false },
  { id: "documentos", nombre: "Documentos", estado: "proximamente", hoy: false },
  { id: "emergencia", nombre: "Emergencia", estado: "proximamente", hoy: false },
];
