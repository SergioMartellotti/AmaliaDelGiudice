import Foto from './Foto';
import { Enlace } from '../rutas';

const DESTACADO =
  'Amalia Del Giudice es solista adjunta de clarinete de la Orquesta Estable del Teatro Argentino de La Plata. Entre 1992 y 2016 fue solista de la Banda Sinfónica de la Ciudad de Buenos Aires.';

// En el inicio: la foto en la orquesta, el primer párrafo de la biografía y el paso a las dos páginas.
export function BiografiaResumen() {
  return (
    <section id="biografia" className="seccion seccion--gris" aria-labelledby="biografia-t">
      <div className="contenedor resumen">
        <Foto
          base="amalia-orquesta"
          className="resumen__foto"
          alt="Amalia Del Giudice con dos compañeros de la fila de clarinetes en el escenario, junto a la partitura de Carmina Burana"
          ancho={1440}
          alto={1920}
          sizes="(max-width: 899px) 100vw, 40vw"
          posicion="50% 35%"
        />
        <div className="resumen__texto">
          <h2 id="biografia-t" className="titulo">
            Biografía
          </h2>
          <p className="bio__destacado">{DESTACADO}</p>
          <p className="resumen__mas">
            Primer Premio por unanimidad de la École Normale de Musique de Paris, solista con orquestas de cuatro países
            y fundadora de Torre7 Ensamble.
          </p>
          <ul className="resumen__enlaces">
            <li>
              <Enlace className="enlace" a="/biografia">
                Leer la biografía
              </Enlace>
            </li>
            <li>
              <Enlace className="enlace" a="/orquestas-y-ensambles">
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
      <div className="contenedor">
        <h1 id="biografia-t" className="titulo" tabIndex={-1}>
          Biografía
        </h1>

        <div className="bio">
          <div className="bio__texto">
            <p className="bio__destacado">{DESTACADO}</p>
            <p>
              Estudió en el Conservatorio Nacional Carlos López Buchardo con Eduardo Ihidoype, Mariano Frogioni y Luis
              Rossi. Con una beca de la Fundación Antorchas se perfeccionó en París con Guy Deplus, y en 1994 obtuvo el
              Primer Premio por unanimidad de la École Normale de Musique de Paris. En Francia ganó además la medalla de
              oro de música de cámara en Montreuil.
            </p>
            <p>
              Hizo cursos con Stanley Drucker, Milan Turkovic y el Amadeus Quartet. Tocó como solista con orquestas de
              Argentina, Chile, Paraguay y Ecuador, y estrenó obras de compositores argentinos como Gabriel Senanes y
              Fernando Lerman.
            </p>
            <p>
              En música de cámara fundó Torre7 Ensamble, integra AKor Trío y dirige el Quinteto y el Ensamble de
              Clarinetes de Buenos Aires. Es artista de Henri Selmer Paris y de BG France, y especialista de producto
              de D’Addario Woodwinds para América Latina.
            </p>
            <p className="bio__seguir">
              <Enlace className="enlace" a="/orquestas-y-ensambles">
                Ver orquestas, ensambles y estrenos
              </Enlace>
            </p>
          </div>

          {/* Foto que pasó el cliente (Facebook, 1440 × 1920). */}
          <Foto
            base="amalia-orquesta"
            className="bio__foto"
            alt="Amalia Del Giudice con dos compañeros de la fila de clarinetes en el escenario, junto a la partitura de Carmina Burana"
            ancho={1440}
            alto={1920}
            sizes="(max-width: 899px) 100vw, 38vw"
            posicion="50% 40%"
          />
        </div>
      </div>
    </section>
  );
}
