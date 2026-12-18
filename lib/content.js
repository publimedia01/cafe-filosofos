import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const ROOT = path.join(process.cwd(), "content");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

export const temas = JSON.parse(read("temas.json"));
export const indice = JSON.parse(read("indice.json"));
const personas = JSON.parse(read("personas.json"));

export function temaNombre(slug) {
  return temas.find((t) => t.slug === slug)?.nombre ?? slug;
}

export function normalizar(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function slugify(s) {
  return normalizar(s).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function decorar(html) {
  // Diálogo de la cafetería como conversación
  html = html.replace(/<p><strong>(Marcos|Elena):<\/strong>/g, (_, q) =>
    `<p class="dlg ${q.toLowerCase()}"><strong>${q}</strong>`);
  // Anclas en los encabezados
  html = html.replace(/<h([23])>(.*?)<\/h\1>/g, (_, n, t) => {
    const id = slugify(t.replace(/<[^>]+>/g, ""));
    return `<h${n} id="${id}">${t}</h${n}>`;
  });
  return html;
}

let _filosofos;
export function getFilosofos() {
  if (_filosofos) return _filosofos;
  const dir = path.join(ROOT, "filosofos");
  const lista = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
    const { data, content } = matter(read(`filosofos/${f}`));
    return { slug: f.replace(/\.md$/, ""), ...data, influido_por: data.influido_por ?? [], influyo_en: data.influyo_en ?? [], ideas: data.ideas ?? [], html: decorar(marked.parse(content)) };
  });
  // Influencias en ambos sentidos
  const porSlug = Object.fromEntries(lista.map((f) => [f.slug, f]));
  for (const f of lista) {
    for (const s of f.influyo_en) if (porSlug[s] && !porSlug[s].influido_por.includes(f.slug)) porSlug[s].influido_por.push(f.slug);
    for (const s of f.influido_por) if (porSlug[s] && !porSlug[s].influyo_en.includes(f.slug)) porSlug[s].influyo_en.push(f.slug);
  }
  _filosofos = lista.sort((a, b) => a.anio - b.anio);
  return _filosofos;
}

export function getFilosofo(slug) {
  return getFilosofos().find((f) => f.slug === slug);
}

export function nombreDe(slug) {
  return getFilosofo(slug)?.nombre ?? personas[slug] ?? slug;
}

let _capitulos;
export function getCapitulos() {
  if (_capitulos) return _capitulos;
  const dir = path.join(ROOT, "capitulos");
  _capitulos = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
    const { data, content } = matter(read(`capitulos/${f}`));
    const secciones = [];
    let actual = { titulo: data.titulo, texto: "" };
    for (const linea of content.split("\n")) {
      const m = linea.match(/^#{2,3} (.+)/);
      if (m) { secciones.push(actual); actual = { titulo: m[1], texto: "" }; }
      else actual.texto += linea + "\n";
    }
    secciones.push(actual);
    return { slug: f.replace(/\.md$/, ""), ...data, html: decorar(marked.parse(content)),
      secciones: secciones.filter((s) => s.texto.trim()).map((s) => ({ ...s, ancla: slugify(s.titulo) })) };
  }).sort((a, b) => a.numero - b.numero);
  return _capitulos;
}

export function getCapitulo(slug) {
  return getCapitulos().find((c) => c.slug === slug);
}

export function capituloPorNumero(n) {
  return getCapitulos().find((c) => c.numero === n);
}

export function getPresentacion() {
  return decorar(marked.parse(read("presentacion.md")));
}

const limpiar = (md) => md.replace(/[*_#>|`]/g, "").replace(/\s+/g, " ").trim();

// Índice de búsqueda que se envía al navegador
export function getIndiceBusqueda() {
  const items = [];
  for (const f of getFilosofos()) {
    items.push({ tipo: "filosofo", titulo: f.nombre, sub: `${f.fechas} · ${f.tradicion}`, texto: f.frase, url: `/filosofo/${f.slug}`, temas: f.ideas.map((i) => i.tema) });
    for (const i of f.ideas) items.push({ tipo: "idea", titulo: f.nombre, sub: temaNombre(i.tema), texto: i.texto, url: `/filosofo/${f.slug}#${i.tema}`, temas: [i.tema] });
  }
  for (const c of getCapitulos()) {
    for (const s of c.secciones) items.push({ tipo: "capitulo", titulo: `Cap. ${c.numero} · ${s.titulo}`, sub: c.titulo, texto: limpiar(s.texto), url: `/capitulo/${c.slug}#${s.ancla}`, temas: [] });
  }
  return items;
}
