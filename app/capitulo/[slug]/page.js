import Link from "next/link";
import { notFound } from "next/navigation";
import { getCapitulos, getCapitulo, nombreDe, temaNombre, getFilosofo } from "@/lib/content";

export function generateStaticParams() {
  return getCapitulos().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const c = getCapitulo((await params).slug);
  return c ? { title: `Capítulo ${c.numero}. ${c.titulo}` } : {};
}

export default async function Capitulo({ params }) {
  const c = getCapitulo((await params).slug);
  if (!c) notFound();
  const caps = getCapitulos();
  const i = caps.findIndex((x) => x.slug === c.slug);
  const ant = caps[i - 1], sig = caps[i + 1];
  return (
    <div className="contenedor">
      <div className="cap-cabecera">
        <div className="etiqueta">Capítulo {c.numero} · {c.epoca}</div>
        <h1>{c.titulo}</h1>
        <p className="subtitulo">{c.subtitulo}</p>
      </div>
      <div className="cap-diseno">
        <article className="lectura" dangerouslySetInnerHTML={{ __html: c.html }} />
        <aside className="lateral">
          <h4>En este capítulo</h4>
          <ul>
            {c.secciones.slice(1).map((s) => (
              <li key={s.ancla} className={["El escenario","Los protagonistas","Cara a cara","La herencia","En la cafetería","Para llevar"].includes(s.titulo) ? "" : "sub"}>
                <a href={`#${s.ancla}`}>{s.titulo}</a>
              </li>
            ))}
          </ul>
          <h4>Fichas</h4>
          <ul>
            {c.filosofos.map((s) => <li key={s}>{getFilosofo(s) ? <Link href={`/filosofo/${s}`}>{nombreDe(s)}</Link> : nombreDe(s)}</li>)}
          </ul>
          <h4>Temas</h4>
          <div className="chips">{c.temas.map((t) => <Link key={t} className="chip" href={`/temas/${t}`}>{temaNombre(t)}</Link>)}</div>
        </aside>
      </div>
      <div className="navcap">
        <span>{ant && <Link href={`/capitulo/${ant.slug}`}>← Cap. {ant.numero}. {ant.titulo}</Link>}</span>
        <span>{sig && <Link href={`/capitulo/${sig.slug}`}>Cap. {sig.numero}. {sig.titulo} →</Link>}</span>
      </div>
    </div>
  );
}
