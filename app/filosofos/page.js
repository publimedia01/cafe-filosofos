import Link from "next/link";
import { getFilosofos, temaNombre } from "@/lib/content";

export const metadata = { title: "Filósofos" };

export default function Filosofos() {
  const lista = getFilosofos();
  const tradiciones = [...new Set(lista.map((f) => f.region.split(" (")[0]))];
  return (
    <div className="contenedor">
      <div className="cap-cabecera">
        <div className="etiqueta">{lista.length} filósofos, por orden cronológico</div>
        <h1>Filósofos</h1>
      </div>
      {tradiciones.map((r) => (
        <section key={r} className="seccion">
          <h2>{r}</h2>
          <div className="rejilla">
            {lista.filter((f) => f.region.startsWith(r)).map((f) => (
              <Link key={f.slug} href={`/filosofo/${f.slug}`} className="tarjeta">
                <div className="meta">{f.fechas} · {f.tradicion}</div>
                <h3>{f.nombre}</h3>
                <p>{f.frase}</p>
                <div className="meta" style={{ marginTop: 8 }}>{f.ideas.map((i) => temaNombre(i.tema)).join(" · ")}</div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
