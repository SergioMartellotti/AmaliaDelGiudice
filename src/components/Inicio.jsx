import Portada from './Portada';
import Foto from './Foto';
import Tapa from './Tapa';
import Contacto from './Contacto';
import { BiografiaResumen } from './Biografia';
import { VideoDestacado } from './Videos';
import { CANAS, DISCOS, MARCAS } from '../data';
import { Enlace } from '../rutas';

const LOGOS = `${import.meta.env.BASE_URL}img/marcas/`;

// Cuatro grabaciones elegidas (enInicio en data.js); cada tapa lleva a la discografía completa.
function DiscosResumen() {
  return (
    <section id="discos" className="seccion seccion--sigue" aria-labelledby="discos-t">
      <div className="contenedor">
        <div className="cabeza">
          <h2 id="discos-t" className="titulo">
            Discografía
          </h2>
          <Enlace className="enlace enlace--solo" a="/discos">
            Ver discografía completa
          </Enlace>
        </div>
        <ul className="discos">
          {DISCOS.filter((d) => d.enInicio).map((d) => (
            <li key={`${d.titulo} ${d.anio}`} className="disco">
              <Enlace className="disco__enlace" a="/discos">
                <Tapa disco={d} />
                <h3 className="disco__titulo">{d.titulo}</h3>
                <p className="disco__dato">{d.enInicio}</p>
              </Enlace>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Los logos de las tres marcas; a la página de marcas se va con «Ver las marcas».
function MarcasResumen() {
  return (
    <section id="marcas" className="seccion" aria-labelledby="marcas-t">
      <div className="contenedor">
        <div className="cabeza">
          <h2 id="marcas-t" className="titulo">
            Marcas
          </h2>
          <Enlace className="enlace enlace--solo" a="/marcas">
            Ver las marcas
          </Enlace>
        </div>
        <ul className="logos">
          {MARCAS.map((m) => (
            <li key={m.marca}>
              <img
                className={`logo logo--${m.logo.archivo.replace('.svg', '')}`}
                src={`${LOGOS}${m.logo.archivo}`}
                alt={m.marca}
                width={m.logo.ancho}
                height={m.logo.alto}
                loading="lazy"
              />
              <span className="logos__rol">{m.rol}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Clases y equipamiento, uno al lado del otro: lo que Amalia ofrece.
function Ofrece() {
  return (
    <section id="clases-y-equipamiento" className="seccion seccion--sigue" aria-label="Clases y equipamiento">
      <div className="contenedor ofrece">
        <div className="ofrece__item">
          {/* PROVISORIO: la misma foto que en Clases, hasta tener una de Amalia dando clase. */}
          <Foto
            base="partitura"
            viaja="partitura"
            como="div"
            className="ofrece__imagen"
            alt=""
            ancho={1280}
            alto={853}
            sizes="(max-width: 1328px) 45vw, 556px"
          />
          <h2 className="titulo">Clases</h2>
          <p className="intro">
            Clases particulares, masterclasses en festivales y congresos, y ensambles de clarinetes con estudiantes.
          </p>
          <Enlace className="enlace enlace--solo" a="/clases" lleva="partitura">
            Ver las clases
          </Enlace>
        </div>
        <div className="ofrece__item">
          <span className="ofrece__imagen ofrece__productos" aria-hidden="true">
            {CANAS.slice(0, 3).map((c) => (
              <img key={c.nombre} src={c.foto} alt="" width="640" height="560" loading="lazy" />
            ))}
          </span>
          <h2 className="titulo">Equipamiento</h2>
          <p className="intro">
            Cañas y boquillas D’Addario para clarinete, con asesoramiento para elegir las que van con tu instrumento.
          </p>
          <Enlace className="enlace enlace--solo" a="/equipamiento">
            Ver cañas y boquillas
          </Enlace>
        </div>
      </div>
    </section>
  );
}

export default function Inicio({ pedido }) {
  return (
    <>
      <Portada />
      <BiografiaResumen />
      <DiscosResumen />
      <VideoDestacado />
      <MarcasResumen />
      <Ofrece />
      <Contacto pedido={pedido} />
    </>
  );
}
