import Link from "next/link";
import { notFound } from "next/navigation";
import { getFilosofos, getFilosofo, nombreDe, temaNombre, capituloPorNumero } from "@/lib/content";

export function generateStaticParams() {
  return getFilosofos().map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }) {
  const f = getFilosofo((await params).slug);
  return f ? { title: f.nombre, description: f.frase } : {};
}

function Persona({ slug }) {
  return getFilosofo(slug) ? <Link href={`/filosofo/${slug}`}>{nombreDe(slug)}</Link> : <span className="pendiente">{nombreDe(slug)}</span>;
}

export default async function Filosofo({ params }) {
  const f = getFilosofo((await params).slug);
  if (!f) notFound();
  const cap = capituloPorNumero(f.capitulo);
  return (
    <div className="contenedor estrecho">
      <div className="ficha-cab">
        <div className="etiqueta">{f.tradicion} · {f.region}</div>
        <h1>{f.nombre}</h1>
        <div className="meta">{f.fechas}{cap && <> · <Link href={`/capitulo/${cap.slug}`}>Capítulo {cap.numero}: {cap.titulo}</Link></>}</div>
        <p className="frase">«{f.frase}»</p>
      </div>
      <div className="lectura" dangerouslySetInnerHTML={{ __html: f.html }} />

      <h2>Sus ideas, por tema</h2>
      {f.ideas.map((i, k) => (
        <div key={k} className="idea" id={i.tema}>
          <Link href={`/temas/${i.tema}`} className="chip" style={{ cursor: "pointer" }}>{temaNombre(i.tema)}</Link>
          <p>{i.texto}</p>
        </div>
      ))}

      <h2>Influencias</h2>
      <div className="influencias">
        <div className="tarjeta">
          <div className="meta">Bebió de</div>
          {f.influido_por.length ? <ul>{f.influido_por.map((s) => <li key={s}><Persona slug={s} /></li>)}</ul> : <p>Sin precursores conocidos en este libro.</p>}
        </div>
        <div className="tarjeta">
          <div className="meta">Influyó en</div>
          {f.influyo_en.length ? <ul>{f.influyo_en.map((s) => <li key={s}><Persona slug={s} /></li>)}</ul> : <p>—</p>}
        </div>
      </div>
      <p style={{ marginTop: 32 }}><Link href="/mapa">Ver el mapa de influencias →</Link></p>
    </div>
  );
}
