import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: { default: "El café de los filósofos", template: "%s · El café de los filósofos" },
  description: "Una historia de la filosofía de Oriente a Occidente, de Tales a hoy, con búsqueda por autores, temas e influencias.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <header className="cabecera">
          <div className="contenedor cabecera-in">
            <Link href="/" className="logo"><span className="taza">☕</span> El café de los filósofos</Link>
            <nav>
              <Link href="/#indice">Capítulos</Link>
              <Link href="/filosofos">Filósofos</Link>
              <Link href="/temas">Temas</Link>
              <Link href="/mapa">Mapa</Link>
              <Link href="/buscar">Buscar</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="pie">
          <div className="contenedor">Una historia de la filosofía en veinte capítulos, que crece con cada pregunta.</div>
        </footer>
      </body>
    </html>
  );
}
