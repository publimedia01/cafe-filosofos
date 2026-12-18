# El café de los filósofos

Historia de la filosofía de Oriente a Occidente, en 20 capítulos, con fichas de filósofos, búsqueda cruzada por temas y mapa de influencias.

Next.js (páginas estáticas) desplegado en Vercel. El contenido está en `content/`:

- `content/capitulos/NN-slug.md`: un capítulo (frontmatter: numero, titulo, subtitulo, epoca, filosofos, temas).
- `content/filosofos/slug.md`: una ficha (fechas, anio, region, tradicion, capitulo, frase, influido_por, influyo_en, ideas por tema). El texto bajo el frontmatter es la ampliación libre.
- `content/temas.json`: los temas de la búsqueda cruzada.
- `content/indice.json`: el índice de los 20 capítulos.
- `content/personas.json`: nombres de autores citados que aún no tienen ficha.

Añadir o ampliar contenido es editar o crear estos archivos; Vercel vuelve a publicar la web en cada cambio.
