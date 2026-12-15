import Foto from './Foto';
import Estrenos from './Estrenos';
import { ENSAMBLES } from '../data';

export default function Orquestas() {
  return (
    <>
      <section id="orquestas-y-ensambles" className="seccion" aria-labelledby="orquestas-t">
        <div className="contenedor">
          <h1 id="orquestas-t" className="titulo" tabIndex={-1}>
            Orquestas y ensambles
          </h1>
          <div className="conjuntos conjuntos--pagina">
            {/* Afiche de AKor Trío sin los textos del concierto (retocado). */}
            <Foto
              base="akor-trio"
              className="conjuntos__foto"
              alt="AKor Trío: Gloria Villa con el violín, Amalia Del Giudice con el clarinete y Carolina Cho con una partitura"
              ancho={882}
              alto={926}
              anchos={[500, 882]}
              sizes="(max-width: 899px) 100vw, 40vw"
            />
            <ul className="ensambles">
              {ENSAMBLES.map((e) => (
                <li key={e.nombre} className="ensamble">
                  <span className="ensamble__nombre">{e.nombre}</span>
                  <span className="ensamble__rol">
                    {e.rol}. {e.cuando}.
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Estrenos />
    </>
  );
}
