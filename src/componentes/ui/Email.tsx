import { sitio } from "@/contenido/sitio";
import { Pendiente } from "./Pendiente";

// Email de contacto configurable (NEXT_PUBLIC_EMAIL). Sin configurar, muestra el marcador pendiente.
export function Email({ className = "underline underline-offset-2" }: { className?: string }) {
  if (!sitio.email) return <Pendiente>email de contacto</Pendiente>;
  return <a className={className} href={`mailto:${sitio.email}`}>{sitio.email}</a>;
}
