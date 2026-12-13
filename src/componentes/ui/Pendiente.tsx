import { sitio } from "@/contenido/sitio";

// Marcador visible de algo que el equipo todavía tiene que definir. Se oculta con NEXT_PUBLIC_OCULTAR_PENDIENTES=1.
export function Pendiente({ children }: { children: React.ReactNode }) {
  if (sitio.ocultarPendientes) return null;
  return <span className="pendiente">[PENDIENTE: {children}]</span>;
}
