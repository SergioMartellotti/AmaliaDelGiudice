import Foto from './Foto';
import { MARCAS } from '../data';
import { Externo } from '../rutas';

const LOGOS = `${import.meta.env.BASE_URL}img/marcas/`;

export default function Marcas() {
  const conCita = MARCAS.find((m) => m.cita);
  return (
    <section id="marcas" className="seccion" aria-labelledby="marcas-t">
      <div className="contenedor">
        <h1 id="marcas-t" className="titulo" tabIndex={-1}>
          Marcas que representa
        </h1>
        <p className="intro">Toca con instrumento Selmer, abrazaderas BG y cañas D’Addario, y representa a las tres casas.</p>
      </div>

      {/* Foto de Amalia publicada por BG France. Pedirle el original y el nombre del fotógrafo. */}
      <div className="franja">
        <div className="contenedor franja__caja">
          <Foto
            base="amalia-bg"
            className="franja__foto"
            alt="Amalia Del Giudice con campera roja, sosteniendo la boquilla de su clarinete con una abrazadera BG"
            ancho={1024}
            alto={645}
            anchos={[500, 960, 1024]}
            sizes="(max-width: 899px) 100vw, 920px"
            prioridad
          />
          <blockquote className="franja__cita">«{conCita.cita}»</blockquote>
        </div>
      </div>

      <div className="contenedor">
        <ul className="marcas">
          {MARCAS.map((m) => (
            <li key={m.marca} className="marca">
              {/* el nombre va escrito debajo: el logo no se lee dos veces */}
              <span className="marca__logo">
                <img
                  className={`logo logo--${m.logo.archivo.replace('.svg', '')}`}
                  src={`${LOGOS}${m.logo.archivo}`}
                  alt=""
                  width={m.logo.ancho}
                  height={m.logo.alto}
                />
              </span>
              <h2 className="nombre">{m.marca}</h2>
              <p className="marca__rol">{m.rol}</p>
              <p className="marca__texto">{m.texto}</p>
              {m.enlace && (
                <Externo className="enlace enlace--solo" href={m.enlace.url}>
                  {m.enlace.texto}
                </Externo>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
