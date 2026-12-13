import { ruta } from "@/contenido/sitio";
import { Menu } from "lucide-react";
import { CtaDemo } from "../ui/Cta";

const links = [
  ["Producto", "#producto"],
  ["Cómo funciona", "#como-funciona"],
  ["Para quién", "#para-quien"],
  ["Preguntas", "#preguntas"],
] as const;

export function Barra() {
  return (
    <header className="sticky top-0 z-50 border-b border-divider bg-bg/95">
      <div className="contenedor flex h-[68px] items-center justify-between gap-4">
        <a href="#top" aria-label="Yunga, inicio" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ruta("/logo-yunga.svg")} alt="Yunga" width={142} height={30} className="h-[30px] w-auto" />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="py-2 text-[0.98rem] font-semibold text-text-2 transition-colors hover:text-action">
              {t}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <CtaDemo origen="barra" className="hidden sm:inline-flex !min-h-[44px] !py-2" />
          <details className="group relative md:hidden">
            <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-[6px] border border-divider [&::-webkit-details-marker]:hidden" aria-label="Menú">
              <Menu size={22} strokeWidth={1.5} aria-hidden />
            </summary>
            <div className="absolute right-0 top-[52px] w-[260px] rounded-[16px] border border-divider bg-surface p-3 shadow-[0_18px_40px_-20px_rgba(34,44,37,0.4)]">
              {links.map(([t, h]) => (
                <a key={h} href={h} className="flex min-h-[44px] items-center rounded-[6px] px-3 font-semibold hover:bg-sunken">
                  {t}
                </a>
              ))}
              <CtaDemo origen="menu" className="mt-2 w-full" />
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
