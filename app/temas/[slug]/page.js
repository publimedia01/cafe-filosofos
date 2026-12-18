import Link from "next/link";
import { notFound } from "next/navigation";
import { temas, getFilosofos } from "@/lib/content";

export function generateStaticParams() {
  return temas.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const t = temas.find((x) => x.slug === slug);
  return t ? { title: t.nombre } : {};
}

export default async function Tema({ params }) {
  const { slug } = await params;
  const t = temas.find((x) => x.slug === slug);
  if (!t) notFound();
  const filas = getFilosofos().flatMap((f) => f.ideas.filter((i) => i.tema === slug).map((i) => ({ f, texto: i.texto })));
  return (
    <div className="contenedor estrecho">
      <div className="cap-cabecera">
        <div className="etiqueta">Tema</div>
        <h1>{t.nombre}</h1>
        <p className="subtitulo">{t.pregunta}</p>
      </div>
      <div className="chips" style={{ margin: "18px 0 24px" }}>
        {temas.map((x) => <Link key={x.slug} href={`/temas/${x.slug}`} className={`chip ${x.slug === slug ? "activo" : ""}`}>{x.nombre}</Link>)}
      </div>
      {filas.length === 0 && <p className="meta">Todavía ningún filósofo del libro habla de este tema. Aparecerán con los próximos capítulos.</p>}
      {filas.map(({ f, texto }, k) => (
        <div key={k} className="tema-fila">
          <div>
            <Link href={`/filosofo/${f.slug}#${slug}`}><strong>{f.nombre}</strong></Link>
            <div className="meta">{f.fechas}<br />{f.tradicion}</div>
          </div>
          <p>{texto}</p>
        </div>
      ))}
    </div>
  );
}
