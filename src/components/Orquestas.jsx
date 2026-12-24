import Foto from './Foto';
import Estrenos from './Estrenos';
import { CARGOS, ENSAMBLES, OTROS_ENSAMBLES, TAMBIEN_INTEGRO } from '../data';
import { Enlace } from '../rutas';

export default function Orquestas({ onPedir }) {
  return (
    <>
      <section id="orquestas-y-ensambles" className="seccion" aria-labelledby="orquestas-t">
        <div className="contenedor">
          <h1 id="orquestas-t" className="titulo" tabIndex={-1}>
            Orquestas y ensambles
          </h1>
          <div className="filas">
            {CARGOS.map((c) => (
              <div key={c.nombre} className="fila">
                <p className="nombre">{c.cuando}</p>
                <div>
                  <h2 className="cargo__nombre">{c.nombre}</h2>
                  <p className="cargo__rol">{c.rol}</p>
                </div>
              </div>
            ))}
            <div className="fila">
              <h2 className="nombre">También integró</h2>
              <ul className="nomina">
                {TAMBIEN_INTEGRO.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="ensambles" className="seccion seccion--gris" aria-labelledby="ensambles-t">
        <div className="contenedor">
          <div className="ensambles">
            <h2 id="ensambles-t" className="titulo">
              Ensambles
            </h2>
            {/* Afiche de AKor Trío sin los textos del concierto (retocado; el original entero está en material/). */}
            <Foto
              base="akor-trio"
              className="ensambles__foto"
              alt="AKor Trío: Gloria Villa con el violín, Amalia Del Giudice con el clarinete y Carolina Cho con una partitura"
              ancho={1080}
              alto={985}
              anchos={[540, 1080]}
              sizes="(max-width: 699px) 100vw, (max-width: 1328px) 45vw, 556px"
            />
            <div className="ensambles__texto">
              <p className="intro">Amalia es fundadora de los grupos con los que toca hoy.</p>
              <ul className="grupos">
                {ENSAMBLES.map((e) => (
                  <li key={e.nombre}>
                    <h3 className="nombre">{e.nombre}</h3>
                    <p className="grupo__texto">{e.texto}</p>
                    {e.discos && (
                      <Enlace className="enlace enlace--solo" a="/discos">
                        {e.discos}
                      </Enlace>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="filas">
            {OTROS_ENSAMBLES.map((o) => (
              <div key={o.titulo} className="fila">
                <h3 className="nombre">{o.titulo}</h3>
                <ul className="nomina">
                  {o.grupos.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Estrenos onPedir={onPedir} />
    </>
  );
}
