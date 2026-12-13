// Envoltorio de las maquetas: el contenido interno es texto HTML real (indexable), descrito como una sola imagen para lectores de pantalla.
export function Maqueta({
  descripcion,
  rotulo = "Datos de ejemplo · Barrio Los Ceibos (demo)",
  children,
  className = "",
}: {
  descripcion: string;
  rotulo?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div role="img" aria-label={descripcion}>
        {children}
      </div>
      <figcaption className="mt-3 text-[0.8rem] text-text-2">{rotulo}</figcaption>
    </figure>
  );
}
