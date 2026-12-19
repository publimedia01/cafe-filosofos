import Link from "next/link";
import { getFilosofos } from "@/lib/content";

export const metadata = { title: "Mapa de influencias" };

const PASO = 130, ALTO_CARRIL = 110, MARGEN_IZQ = 110, MARGEN_SUP = 40;

export default function Mapa() {
  const fs = getFilosofos();
  const carriles = [...new Set(fs.map((f) => f.region.split(" (")[0]))];
  const pos = {};
  fs.forEach((f, i) => {
    const c = carriles.indexOf(f.region.split(" (")[0]);
    pos[f.slug] = { x: MARGEN_IZQ + i * PASO + 60, y: MARGEN_SUP + c * ALTO_CARRIL + ALTO_CARRIL / 2 + (i % 2 ? 14 : -14) };
  });
  const ancho = MARGEN_IZQ + fs.length * PASO + 40;
  const alto = MARGEN_SUP + carriles.length * ALTO_CARRIL + 30;
  const aristas = fs.flatMap((f) => f.influyo_en.filter((s) => pos[s]).map((s) => [f.slug, s]));

  return (
    <div className="contenedor">
      <div className="cap-cabecera">
        <div className="etiqueta">Quién leyó a quién</div>
        <h1>Mapa de influencias</h1>
        <p className="subtitulo">De izquierda a derecha, en orden cronológico; cada flecha va del maestro o precursor al heredero. Pulsa un nombre para abrir su ficha. El mapa crece con cada capítulo.</p>
      </div>
      <div className="mapa-envoltura" style={{ marginTop: 24 }}>
        <svg width={ancho} height={alto} role="img" aria-label="Mapa de influencias entre filósofos">
          <defs>
            <marker id="flecha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#b08a6e" />
            </marker>
          </defs>
          {carriles.map((c, i) => (
            <g key={c}>
              <rect x="0" y={MARGEN_SUP + i * ALTO_CARRIL} width={ancho} height={ALTO_CARRIL} fill={i % 2 ? "#fbf8f3" : "#ffffff"} />
              <text x="12" y={MARGEN_SUP + i * ALTO_CARRIL + 22} fontFamily="sans-serif" fontSize="12" fontWeight="600" fill="#9a4a2c" letterSpacing="1">{c.toUpperCase()}</text>
            </g>
          ))}
          {aristas.map(([a, b], k) => {
            const p = pos[a], q = pos[b];
            const mx = (p.x + q.x) / 2, my = Math.max(12, Math.min(p.y, q.y) - 40 - Math.abs(q.x - p.x) * 0.08);
            return <path key={k} d={`M${p.x + 8},${p.y} Q${mx},${my} ${q.x - 10},${q.y}`} fill="none" stroke="#c9ad94" strokeWidth="1.4" markerEnd="url(#flecha)" />;
          })}
          {fs.map((f) => {
            const p = pos[f.slug];
            return (
              <Link key={f.slug} href={`/filosofo/${f.slug}`}>
                <g style={{ cursor: "pointer" }}>
                  <circle cx={p.x} cy={p.y} r="7" fill="#9a4a2c" />
                  <text x={p.x} y={p.y + 24} textAnchor="middle" fontFamily="Georgia, serif" fontSize="13.5" fill="#2b2521">{f.corto ?? f.nombre.split(" (")[0].replace(/ de [A-ZÁÉÍÓÚ].*$/, "")}</text>
                  <text x={p.x} y={p.y + 39} textAnchor="middle" fontFamily="sans-serif" fontSize="10.5" fill="#6b5f55">{f.fechas.split(" (")[0]}</text>
                </g>
              </Link>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
