import Foto from './Foto';
import { CLASES } from '../data';

export default function Clases({ onPedir }) {
  return (
    <section id="clases" className="seccion" aria-labelledby="clases-t">
      <div className="contenedor">
        <div className="clases">
          <div>
            <h1 id="clases-t" className="titulo" tabIndex={-1}>
              Clases
            </h1>
            <p className="intro">
              Amalia da clases particulares de clarinete y trabaja con ensambles y orquestas de estudiantes. Contale qué
              estás tocando y qué querés mejorar.
            </p>
            <button type="button" className="boton" onClick={() => onPedir('clases', '')}>
              Consultar por clases
            </button>
          </div>
          {/* PROVISORIO: foto de Wikimedia Commons. Reemplazar por una foto de Amalia dando clase. */}
          <Foto
            base="partitura"
            viaja="partitura"
            className="clases__foto"
            alt="Una partitura abierta en un atril, iluminada con luz azul durante un concierto"
            ancho={1280}
            alto={853}
            sizes="(max-width: 699px) 100vw, (max-width: 1328px) 52vw, 650px"
            prioridad
          />
        </div>
        <dl className="filas oferta">
          {CLASES.map((c) => (
            <div key={c.nombre} className="fila">
              <dt className="nombre">{c.nombre}</dt>
              <dd>{c.texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
