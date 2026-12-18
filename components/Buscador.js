"use client";
import { useMemo, useState, useEffect } from "react";
import Link from "next/link";

const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function resaltar(texto, terminos) {
  if (!terminos.length) return texto;
  const n = norm(texto);
  const marcas = [];
  for (const t of terminos) {
    let i = n.indexOf(t);
    while (i !== -1) { marcas.push([i, i + t.length]); i = n.indexOf(t, i + t.length); }
  }
  if (!marcas.length) return texto;
  marcas.sort((a, b) => a[0] - b[0]);
  const out = []; let pos = 0;
  for (const [a, b] of marcas) {
    if (a < pos) continue;
    out.push(texto.slice(pos, a), <mark key={a}>{texto.slice(a, b)}</mark>);
    pos = b;
  }
  out.push(texto.slice(pos));
  return out;
}

function recorte(texto, terminos, largo = 220) {
  if (texto.length <= largo) return texto;
  const n = norm(texto);
  const i = terminos.length ? Math.max(0, n.indexOf(terminos[0])) : 0;
  const ini = Math.max(0, i - 60);
  return (ini > 0 ? "…" : "") + texto.slice(ini, ini + largo) + "…";
}

const TIPOS = { filosofo: "Filósofo", idea: "Idea", capitulo: "Capítulo" };

export default function Buscador({ items, temas, inicial = "", temaInicial = "" }) {
  const [q, setQ] = useState(inicial);
  const [tema, setTema] = useState(temaInicial);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("q")) setQ(p.get("q"));
    if (p.get("tema")) setTema(p.get("tema"));
  }, []);

  const terminos = useMemo(() => norm(q).split(/\s+/).filter((t) => t.length > 1), [q]);

  const resultados = useMemo(() => {
    if (!terminos.length && !tema) return [];
    return items
      .filter((it) => (!tema || it.temas.includes(tema)) && (it.tipo !== "capitulo" || !tema))
      .map((it) => {
        const h = norm(`${it.titulo} ${it.sub} ${it.texto}`);
        const ok = terminos.every((t) => h.includes(t));
        const puntos = terminos.reduce((s, t) => s + (norm(it.titulo).includes(t) ? 3 : 0), 0) + (it.tipo === "idea" ? 1 : 0);
        return ok ? { ...it, puntos } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.puntos - a.puntos)
      .slice(0, 60);
  }, [items, terminos, tema]);

  return (
    <div className="buscador">
      <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busca un filósofo, una idea o una palabra: alma, átomos, felicidad…" />
      <div className="chips" style={{ margin: "14px 0 6px" }}>
        <button className={`chip ${!tema ? "activo" : ""}`} onClick={() => setTema("")}>Todos los temas</button>
        {temas.map((t) => (
          <button key={t.slug} className={`chip ${tema === t.slug ? "activo" : ""}`} onClick={() => setTema(tema === t.slug ? "" : t.slug)}>{t.nombre}</button>
        ))}
      </div>
      {(terminos.length > 0 || tema) && <p className="meta">{resultados.length} resultado{resultados.length === 1 ? "" : "s"}</p>}
      <div>
        {resultados.map((r, i) => (
          <Link key={i} href={r.url} className="resultado">
            <div className="meta">{TIPOS[r.tipo]} · {r.sub}</div>
            <div className="r-titulo">{resaltar(r.titulo, terminos)}</div>
            <div className="r-texto">{resaltar(recorte(r.texto, terminos), terminos)}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
