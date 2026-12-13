export function Etiqueta({ num, children, className = "" }: { num?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={`etiqueta ${className}`}>
      {num ? <span className="num cifra">{num}</span> : null}
      {children}
    </p>
  );
}
