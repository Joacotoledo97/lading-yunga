// Curvas de nivel: la firma visual de la marca. Generadas con una función determinista (sin imágenes).
type Props = { className?: string; anillos?: number; semilla?: number; dibuja?: boolean; reverso?: boolean };

function contorno(cx: number, cy: number, r: number, semilla: number, k: number) {
  const pasos = 36;
  const pts: [number, number][] = [];
  for (let i = 0; i < pasos; i++) {
    const a = (i / pasos) * Math.PI * 2;
    const ruido =
      Math.sin(a * 2 + semilla) * 0.1 + Math.sin(a * 3 - semilla * 1.7 + k * 0.4) * 0.07 + Math.sin(a * 5 + semilla * 0.6) * 0.035;
    const rr = r * (1 + ruido);
    pts.push([cx + Math.cos(a) * rr * 1.25, cy + Math.sin(a) * rr * 0.85]);
  }
  // Curva cerrada suave (Catmull-Rom a Bézier)
  const n = pts.length;
  let d = `M${pts[0][0].toFixed(0)} ${pts[0][1].toFixed(0)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(0)} ${c1[1].toFixed(0)} ${c2[0].toFixed(0)} ${c2[1].toFixed(0)} ${p2[0].toFixed(0)} ${p2[1].toFixed(0)}`;
  }
  return d + "Z";
}

export function Topografia({ className = "", anillos = 14, semilla = 1, dibuja = false, reverso = false }: Props) {
  const cx = 600 + semilla * 18, cy = 360 - semilla * 10;
  const trazos = Array.from({ length: anillos }, (_, i) => contorno(cx, cy, 40 + i * 34, semilla, i));
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1200 720"
      preserveAspectRatio="xMidYMid slice"
      className={`topo ${reverso ? "topo-reverso" : ""} ${dibuja ? "topo-dibuja" : ""} ${className}`}
    >
      {trazos.map((d, i) => (
        <path key={i} d={d} pathLength={1} style={{ ["--i" as string]: i }} />
      ))}
    </svg>
  );
}
