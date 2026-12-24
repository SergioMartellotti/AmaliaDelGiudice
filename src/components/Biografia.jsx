import Foto from './Foto';
import Texto from './Texto';
import { BIOGRAFIA } from '../data';
import { Enlace } from '../rutas';

// Foto que pasó el cliente (Facebook, 1440 × 1920).
const ORQUESTA = {
  base: 'amalia-orquesta',
  viaja: 'orquesta',
  alt: 'Amalia Del Giudice, a la izquierda, con dos compañeros de la fila de clarinetes en el escenario',
  ancho: 1440,
  alto: 1920,
};

// En el inicio: la foto en la orquesta, lo que la portada todavía no contó y el paso a las dos páginas.
export function BiografiaResumen() {
  return (
    <section id="biografia" className="seccion" aria-labelledby="biografia-t">
      <div className="contenedor resumen">
        <h2 id="biografia-t" className="titulo">
          Biografía
        </h2>
        {/* el encuadre: desde apenas arriba del pelo hasta donde terminan los tres clarinetes */}
        <Foto {...ORQUESTA} className="resumen__foto" sizes="(max-width: 899px) 100vw, (max-width: 1328px) 54vw, 660px" posicion="50% 44%" />
        <div className="resumen__texto">
          <p className="resumen__destacado">{BIOGRAFIA.resumen}</p>
          <p className="resumen__mas">{BIOGRAFIA.resumenMas}</p>
          <ul className="enlaces">
            <li>
              <Enlace className="enlace enlace--solo" a="/biografia" lleva="orquesta">
                Leer la biografía
              </Enlace>
            </li>
            <li>
              <Enlace className="enlace enlace--solo" a="/orquestas-y-ensambles">
                Orquestas y ensambles
              </Enlace>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function Biografia() {
  return (
    <section id="biografia" className="seccion" aria-labelledby="biografia-t">
      <div className="contenedor bio">
        <h1 id="biografia-t" className="titulo" tabIndex={-1}>
          Biografía
        </h1>
        <p className="bio__destacado">{BIOGRAFIA.destacado}</p>

        <figure className="bio__retrato">
          <Foto
            {...ORQUESTA}
            como="div"
            className="bio__foto"
            sizes="(max-width: 699px) 100vw, (max-width: 1328px) 38vw, 464px"
            posicion="50% 40%"
            prioridad
          />
          <figcaption className="nota">Amalia, a la izquierda, con sus compañeros de la fila de clarinetes.</figcaption>
        </figure>

        <div className="bio__texto">
          {BIOGRAFIA.capitulos.map((c) => (
            <section key={c.titulo} className="capitulo">
              <h2 className="nombre">{c.titulo}</h2>
              {c.parrafos.map((p) => (
                <p key={p}>
                  <Texto>{p}</Texto>
                </p>
              ))}
            </section>
          ))}
          <ul className="enlaces">
            <li>
              <Enlace className="enlace enlace--solo" a="/orquestas-y-ensambles">
                Orquestas, ensambles y estrenos
              </Enlace>
            </li>
            <li>
              <Enlace className="enlace enlace--solo" a="/discos">
                Discografía
              </Enlace>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
