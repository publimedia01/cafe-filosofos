import Link from "next/link";
import { temas, getFilosofos } from "@/lib/content";

export const metadata = { title: "Temas" };

export default function Temas() {
  const fs = getFilosofos();
  return (
    <div className="contenedor">
      <div className="cap-cabecera">
        <div className="etiqueta">Búsqueda cruzada</div>
        <h1>Temas</h1>
        <p className="subtitulo">Elige una gran pregunta y mira qué respondió cada filósofo, de más antiguo a más reciente.</p>
      </div>
      <div className="rejilla" style={{ marginTop: 24 }}>
        {temas.map((t) => {
          const n = fs.filter((f) => f.ideas.some((i) => i.tema === t.slug)).length;
          return (
            <Link key={t.slug} href={`/temas/${t.slug}`} className="tarjeta">
              <h3>{t.nombre}</h3>
              <p>{t.pregunta}</p>
              <div className="meta" style={{ marginTop: 8 }}>{n} filósofo{n === 1 ? "" : "s"}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
