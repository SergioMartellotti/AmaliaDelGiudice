import Foto from './Foto';
import { ENSAMBLES } from '../data';

export default function Biografia() {
  return (
    <section id="biografia" className="seccion" aria-labelledby="biografia-t">
      <div className="contenedor">
        <h2 id="biografia-t" className="titulo">
          Biografía
        </h2>

        <div className="bio">
          <div className="bio__texto">
            <p className="bio__destacado">
              Amalia Del Giudice es solista adjunta de clarinete de la Orquesta Estable del Teatro Argentino de La Plata.
              Entre 1992 y 2016 fue solista de la Banda Sinfónica de la Ciudad de Buenos Aires.
            </p>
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

        <div className="conjuntos">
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
          <div className="conjuntos__texto">
            <h3 className="subtitulo">Orquestas y ensambles</h3>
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
      </div>
    </section>
  );
}
