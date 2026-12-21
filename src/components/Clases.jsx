import Foto from './Foto';
import { CLASES } from '../data';

export default function Clases({ onPedir }) {
  return (
    <section id="clases" className="seccion seccion--gris" aria-labelledby="clases-t">
      <div className="contenedor par">
        {/* PROVISORIO: foto de Wikimedia Commons. Reemplazar por una foto de Amalia dando clase. */}
        <Foto
          base="partitura"
          className="par__foto"
          alt="Una partitura abierta en un atril, iluminada con luz azul durante un concierto"
          ancho={1280}
          alto={853}
          sizes="(max-width: 899px) 100vw, 45vw"
        />
        <div>
          <h1 id="clases-t" className="titulo" tabIndex={-1}>
            Clases
          </h1>
          <p className="intro">
            Clases particulares, masterclasses en festivales y congresos, y ensambles de clarinetes con estudiantes.
          </p>
          <dl className="clases">
            {CLASES.map((c) => (
              <div key={c.nombre} className="clase">
                <dt>{c.nombre}</dt>
                <dd>{c.texto}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="boton" onClick={() => onPedir('clases', '')}>
            Consultar por clases
          </button>
        </div>
      </div>
    </section>
  );
}
