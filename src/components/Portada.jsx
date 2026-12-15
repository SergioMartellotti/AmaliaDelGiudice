import Foto from './Foto';
import Tapa from './Tapa';
import { DISCOS, YOUTUBE } from '../data';
import { Enlace } from '../rutas';

export default function Portada() {
  // el último disco que no sea un single
  const ultimo = DISCOS.find((d) => !d.tipo);
  return (
    <section id="inicio" className="portada" aria-labelledby="inicio-t">
      <div className="portada__texto">
        <h1 id="inicio-t" className="portada__nombre">
          Amalia <span>Del Giudice</span>
        </h1>
        <p className="portada__oficio">Clarinetista</p>
        <p className="portada__bajada">
          Solista adjunta de la Orquesta Estable del Teatro Argentino de La Plata y Primer Premio por unanimidad de la
          École Normale de Musique de Paris.
        </p>
        <div className="acciones">
          <Enlace className="boton" a="/#contacto">
            Escribir a Amalia
          </Enlace>
          <a className="boton boton--borde" href={YOUTUBE} target="_blank" rel="noreferrer">
            Ver videos en YouTube
          </a>
        </div>

        <Enlace className="portada__disco" a="/discos">
          <Tapa disco={ultimo} chica />
          <span>
            <span className="portada__disco-rotulo">Último disco</span>
            <span className="portada__disco-titulo">{ultimo.titulo}</span>
            <span className="portada__disco-dato">
              {ultimo.con}, {ultimo.anio}
            </span>
          </span>
        </Enlace>
      </div>

      {/* Retrato de Amalia publicado por Henri Selmer Paris. Pedirle a Amalia el original y el nombre del fotógrafo. */}
      <Foto
        base="amalia-retrato"
        className="portada__foto"
        alt="Amalia Del Giudice con su clarinete, en un retrato de estudio sobre fondo celeste"
        ancho={1280}
        alto={1600}
        sizes="(max-width: 899px) 100vw, 50vw"
        posicion="50% 22%"
        prioridad
      />
    </section>
  );
}
