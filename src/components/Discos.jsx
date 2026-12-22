import Tapa from './Tapa';
import { DISCOS } from '../data';

// «Escuchar en YouTube», o con varias plataformas «Escuchar en YouTube, Spotify y Apple Music».
function Escuchar({ disco }) {
  const lugares = disco.escuchar ?? [];
  if (!lugares.length) return null;
  const externo = { target: '_blank', rel: 'noreferrer' };
  if (lugares.length === 1) {
    const [l] = lugares;
    return (
      <p className="disco__escuchar">
        <a className="enlace" href={l.url} {...externo}>
          Escuchar {l.tema ? `${l.tema} ` : ''}en {l.donde}
          <span className="oculto">: {disco.titulo}</span>
        </a>
      </p>
    );
  }
  return (
    <p className="disco__escuchar">
      Escuchar en{' '}
      {lugares.map((l, n) => (
        <span key={l.donde}>
          {n > 0 && (n === lugares.length - 1 ? ' y ' : ', ')}
          <a className="enlace" href={l.url} {...externo}>
            {l.donde}
            <span className="oculto">: {disco.titulo}</span>
          </a>
        </span>
      ))}
    </p>
  );
}

export default function Discos() {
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
        <ul className="discos">
          {DISCOS.map((d) => (
            <li key={`${d.titulo} ${d.anio}`} className="disco">
              <Tapa disco={d} />
              <h2 className="disco__titulo">{d.titulo}</h2>
              <p className="disco__dato">{d.con}</p>
              <p className="disco__anio">{d.tipo ? `${d.tipo}, ${d.anio}` : d.anio}</p>
              <Escuchar disco={d} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
