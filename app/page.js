import Link from "next/link";
import { indice, temas, getCapitulos, getFilosofos, getPresentacion } from "@/lib/content";

export default function Inicio() {
  const caps = getCapitulos();
  const filosofos = getFilosofos();
  const porNumero = Object.fromEntries(caps.map((c) => [c.numero, c]));
  return (
    <div className="contenedor">
      <section className="hero">
        <div className="etiqueta">Historia de la filosofía · De Oriente a Occidente</div>
        <h1>El café de los filósofos</h1>
        <p className="lema">Veintisiete siglos de preguntas sobre el mundo, el yo y cómo vivir. Cada capítulo termina en una cafetería, donde Marcos pregunta y Elena responde.</p>
        <form action="/buscar" className="buscador" style={{ maxWidth: 640 }}>
          <input name="q" placeholder="¿Qué dijeron sobre la belleza, el alma, la justicia…?" />
        </form>
      </section>

      <section className="seccion">
        <h2>Explora por tema</h2>
        <div className="chips">
          {temas.map((t) => <Link key={t.slug} href={`/temas/${t.slug}`} className="chip">{t.nombre}</Link>)}
        </div>
      </section>

      <section className="seccion" id="indice">
        <h2>Capítulos</h2>
        <div className="rejilla">
          {indice.map((c) => {
            const cap = porNumero[c.numero];
            return cap ? (
              <Link key={c.numero} href={`/capitulo/${cap.slug}`} className="tarjeta">
                <div className="numero">Capítulo {c.numero}</div>
                <h3>{c.titulo}</h3>
                <p>{c.autores}</p>
                <div className="meta" style={{ marginTop: 8 }}>{c.epoca}</div>
              </Link>
            ) : (
              <div key={c.numero} className="tarjeta proxima">
                <div className="numero" style={{ color: "inherit" }}>Capítulo {c.numero} · próximamente</div>
                <h3>{c.titulo}</h3>
                <p>{c.autores}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="seccion">
        <h2>Filósofos</h2>
        <div className="rejilla">
          {filosofos.slice(0, 8).map((f) => (
            <Link key={f.slug} href={`/filosofo/${f.slug}`} className="tarjeta">
              <div className="meta">{f.fechas}</div>
              <h3>{f.nombre}</h3>
              <p>{f.frase}</p>
            </Link>
          ))}
        </div>
        <p><Link href="/filosofos">Ver los {filosofos.length} filósofos →</Link></p>
      </section>

      <section className="seccion estrecho lectura" style={{ marginLeft: 0 }}>
        <h2 style={{ borderTop: 0, paddingTop: 0 }}>Antes de empezar: un café y dos personajes</h2>
        <div dangerouslySetInnerHTML={{ __html: getPresentacion() }} />
      </section>
    </div>
  );
}
