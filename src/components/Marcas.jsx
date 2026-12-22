import Foto from './Foto';
import { MARCAS } from '../data';

const LOGOS = `${import.meta.env.BASE_URL}img/marcas/`;

export default function Marcas() {
  return (
    <section id="marcas" className="seccion" aria-labelledby="marcas-t">
      <div className="contenedor">
        <h1 id="marcas-t" className="titulo" tabIndex={-1}>
          Marcas que representa
        </h1>
        <p className="intro">Toca con instrumento Selmer, abrazaderas BG y cañas D’Addario, y representa a las tres casas.</p>
        <div className="marcas-par">
          {/* Foto de Amalia publicada por BG France. Pedirle el original y el nombre del fotógrafo. */}
          <Foto
            base="amalia-bg"
            className="marcas-par__foto"
            alt="Amalia Del Giudice con campera roja, sosteniendo la boquilla de su clarinete con una abrazadera BG"
            ancho={1024}
            alto={645}
            anchos={[500, 960, 1024]}
            sizes="(max-width: 899px) 100vw, 50vw"
            posicion="45% 40%"
          />
          <ul className="marcas">
            {MARCAS.map((m) => (
              <li key={m.marca} className="marca">
                {/* el nombre va escrito debajo: el logo no se lee dos veces */}
                <img
                  className={`marca__logo marca__logo--${m.logo.archivo.replace('.svg', '')}`}
                  src={`${LOGOS}${m.logo.archivo}`}
                  alt=""
                  width={m.logo.ancho}
                  height={m.logo.alto}
                  loading="lazy"
                />
                <h2 className="marca__nombre">{m.marca}</h2>
                <p className="marca__rol">{m.rol}</p>
                {m.cita && <blockquote className="marca__cita">«{m.cita}»</blockquote>}
                <p className="marca__texto">{m.texto}</p>
                {m.enlace && (
                  <a className="enlace marca__enlace" href={m.enlace} target="_blank" rel="noreferrer">
                    Ver su página en {m.marca}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
