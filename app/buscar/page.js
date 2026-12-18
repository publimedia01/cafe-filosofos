import Buscador from "@/components/Buscador";
import { getIndiceBusqueda, temas } from "@/lib/content";

export const metadata = { title: "Buscar" };

export default function Buscar() {
  return (
    <div className="contenedor estrecho">
      <div className="cap-cabecera">
        <div className="etiqueta">Búsqueda cruzada</div>
        <h1>¿Qué dijeron sobre…?</h1>
        <p className="subtitulo">Escribe una palabra, filtra por tema, o las dos cosas: «belleza» en Estética, «alma» en El yo y la mente.</p>
      </div>
      <Buscador items={getIndiceBusqueda()} temas={temas} />
    </div>
  );
}
