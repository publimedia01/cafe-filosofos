import Link from "next/link";
import { getFilosofos } from "@/lib/content";

export const metadata = { title: "Mapa de influencias" };

const PASO = 120, ALTO_CARRIL = 104, MARGEN_IZQ = 120, MARGEN_SUP = 30;

const EPOCAS = [
  { id: "antiguedad", nombre: "Antigüedad", desde: 1, hasta: 8 },
  { id: "medieval", nombre: "Edad Media y Renacimiento", desde: 9, hasta: 10 },
  { id: "moderna", nombre: "Edad Moderna y siglo XIX", desde: 11, hasta: 16 },
  { id: "contemporanea", nombre: "Siglos XX y XXI", desde: 17, hasta: 20 },
];

const carril = (f) => f.region.split(" (")[0];
const etiqueta = (f) => f.corto ?? f.nombre.split(" (")[0].replace(/ de [A-ZÁÉÍÓÚ].*$/, "");

function MapaEpoca({ lista, todos }) {
  const carriles = [...new Set(lista.map(carril))];
  const pos = {};
  lista.forEach((f, i) => {
    pos[f.slug] = { x: MARGEN_IZQ + i * PASO + 50, y: MARGEN_SUP + carriles.indexOf(carril(f)) * ALTO_CARRIL + ALTO_CARRIL / 2 + (i % 2 ? 12 : -12) };
  });
  const ancho = MARGEN_IZQ + lista.length * PASO + 30;
  const alto = MARGEN_SUP + carriles.length * ALTO_CARRIL + 20;
  const aristas = lista.flatMap((f) => f.influyo_en.filter((s) => pos[s]).map((s) => [f.slug, s]));
  return (
    <div className="mapa-envoltura">
      <svg width={ancho} height={alto} role="img" aria-label="Mapa de influencias">
        <defs>
          <marker id="flecha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#b08a6e" />
          </marker>
        </defs>
        {carriles.map((c, i) => (
          <g key={c}>
            <rect x="0" y={MARGEN_SUP + i * ALTO_CARRIL} width={ancho} height={ALTO_CARRIL} fill={i % 2 ? "#fbf8f3" : "#ffffff"} />
            <text x="12" y={MARGEN_SUP + i * ALTO_CARRIL + 20} fontFamily="sans-serif" fontSize="11.5" fontWeight="600" fill="#9a4a2c" letterSpacing="1">{c.toUpperCase()}</text>
          </g>
        ))}
        {aristas.map(([a, b], k) => {
          const p = pos[a], q = pos[b];
          const mx = (p.x + q.x) / 2, my = Math.max(12, Math.min(p.y, q.y) - 36 - Math.abs(q.x - p.x) * 0.07);
          return <path key={k} d={`M${p.x + 8},${p.y} Q${mx},${my} ${q.x - 10},${q.y}`} fill="none" stroke="#c9ad94" strokeWidth="1.3" markerEnd="url(#flecha)" />;
        })}
        {lista.map((f) => {
          const p = pos[f.slug];
          return (
            <Link key={f.slug} href={`/filosofo/${f.slug}`}>
              <g style={{ cursor: "pointer" }}>
                <circle cx={p.x} cy={p.y} r="7" fill="#9a4a2c" />
                <text x={p.x} y={p.y + 23} textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fill="#2b2521">{etiqueta(f)}</text>
                <text x={p.x} y={p.y + 37} textAnchor="middle" fontFamily="sans-serif" fontSize="10" fill="#6b5f55">{f.fechas.split(" (")[0]}</text>
              </g>
            </Link>
          );
        })}
      </svg>
    </div>
  );
}

export default function Mapa() {
  const fs = getFilosofos();
  return (
    <div className="contenedor">
      <div className="cap-cabecera">
        <div className="etiqueta">Quién leyó a quién</div>
        <h1>Mapa de influencias</h1>
        <p className="subtitulo">Un mapa por época. De izquierda a derecha, en orden cronológico; cada flecha va del precursor al heredero dentro de la misma época. Las influencias entre épocas aparecen en la ficha de cada filósofo.</p>
      </div>
      <div className="chips" style={{ margin: "18px 0 8px" }}>
        {EPOCAS.map((e) => <a key={e.id} href={`#${e.id}`} className="chip">{e.nombre}</a>)}
      </div>
      {EPOCAS.map((e) => {
        const lista = fs.filter((f) => f.capitulo >= e.desde && f.capitulo <= e.hasta);
        return (
          <section key={e.id} id={e.id} className="seccion" style={{ scrollMarginTop: 84 }}>
            <h2>{e.nombre} <span className="meta">· capítulos {e.desde}–{e.hasta} · {lista.length} filósofos</span></h2>
            <MapaEpoca lista={lista} todos={fs} />
          </section>
        );
      })}
    </div>
  );
}
