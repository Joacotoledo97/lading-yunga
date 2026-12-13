import { sitio } from "@/contenido/sitio";
import { Pendiente } from "./Pendiente";

// Enlace al email de contacto, o el marcador de pendiente si todavía no se configuró.
export function Email({ className }: { className?: string }) {
  if (!sitio.email) return <Pendiente>email de contacto</Pendiente>;
  return <a className={className} href={`mailto:${sitio.email}`}>{sitio.email}</a>;
}
