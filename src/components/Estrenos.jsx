import { ESTRENOS, SOLISTA_CON } from '../data';
import { Enlace } from '../rutas';

export default function Estrenos({ onPedir }) {
  return (
    <section id="estrenos" className="seccion" aria-labelledby="estrenos-t">
      <div className="contenedor">
        <h2 id="estrenos-t" className="titulo">
          Estrenos mundiales
        </h2>
        <ul className="estrenos">
          {ESTRENOS.map((e) => (
            <li key={e.obra}>
              <h3 className="obra__titulo">{e.obra}</h3>
              <p className="nombre">{e.autor}</p>
              <p className="obra__nota">{e.nota}</p>
              <Enlace className="enlace enlace--solo" a={e.enlace.a}>
                {e.enlace.texto}
              </Enlace>
            </li>
          ))}
        </ul>
        <div className="filas">
          <div className="fila">
            <h2 className="nombre">Tocó como solista con</h2>
            <ul className="nomina">
              {SOLISTA_CON.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
        <button type="button" className="boton" onClick={() => onPedir('concierto', '')}>
          Consultar por un concierto
        </button>
      </div>
    </section>
  );
}
