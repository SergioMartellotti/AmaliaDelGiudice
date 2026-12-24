import Tapa from './Tapa';
import { DISCOS } from '../data';
import { Externo } from '../rutas';

// «Escuchar en YouTube», o con varias plataformas «Escuchar en YouTube, Spotify y Apple Music».
// Con una sola, el link abarca también la tapa (en styles.css, «disco__escuchar--unico»): es lo primero que se toca.
function Escuchar({ disco, boton = false }) {
  const lugares = disco.escuchar ?? [];
  if (!lugares.length) return null;
  if (lugares.length === 1) {
    const [l] = lugares;
    return (
      <p className="disco__escuchar disco__escuchar--unico">
        <Externo className={boton ? 'boton' : 'enlace enlace--solo'} href={l.url}>
          Escuchar {l.tema ? `${l.tema} ` : ''}en {l.donde}
          <span className="oculto">: {disco.titulo}</span>
        </Externo>
      </p>
    );
  }
  return (
    <p className="disco__escuchar">
      Escuchar en{' '}
      {lugares.map((l, n) => (
        <span key={l.donde}>
          {n > 0 && (n === lugares.length - 1 ? ' y ' : ', ')}
          <Externo className="enlace" href={l.url}>
            {l.donde}
            <span className="oculto">: {disco.titulo}</span>
          </Externo>
        </span>
      ))}
    </p>
  );
}

function Disco({ disco, ultimo = false }) {
  return (
    <li className={`disco${ultimo ? ' disco--ultimo' : ''}`}>
      <Tapa disco={disco} prioridad={ultimo} sizes="(max-width: 620px) 120px, (max-width: 1100px) 33vw, 280px" />
      <div className="disco__datos">
        {ultimo && <p className="disco__dato">Último disco</p>}
        <h2 className="disco__titulo">{disco.titulo}</h2>
        <p className="disco__dato">{disco.con}</p>
        {disco.obras && <p className="disco__dato">{disco.obras}</p>}
        <p className="disco__dato">{disco.tipo ? `${disco.tipo}, ${disco.anio}` : disco.anio}</p>
        <Escuchar disco={disco} boton={ultimo} />
      </div>
    </li>
  );
}

export default function Discos() {
  const [ultimo, ...anteriores] = DISCOS;
  return (
    <section id="discos" className="seccion" aria-labelledby="discos-t">
      <div className="contenedor">
        <h1 id="discos-t" className="titulo" tabIndex={-1}>
          Discografía
        </h1>
        <p className="intro">
          Grabaciones con Torre7 Ensamble, el Trío Sine Nomine y el Quinteto de Vientos Argos, y obras de Gabriel Senanes y
          Fernando Lerman.
        </p>
        <ul className="discos discos--todos">
          <Disco disco={ultimo} ultimo />
          {anteriores.map((d) => (
            <Disco key={`${d.titulo} ${d.anio}`} disco={d} />
          ))}
        </ul>
      </div>
    </section>
  );
}
