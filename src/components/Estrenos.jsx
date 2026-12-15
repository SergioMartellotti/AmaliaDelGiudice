import { ESTRENOS, SOLISTA_CON } from '../data';

export default function Estrenos() {
  return (
    <section id="estrenos" className="seccion seccion--gris" aria-labelledby="estrenos-t">
      <div className="contenedor">
        <h2 id="estrenos-t" className="titulo">
          Estrenos y conciertos como solista
        </h2>
        <div className="estrenos">
          <div>
            <h3 className="subtitulo">Estrenos mundiales</h3>
            <ul className="obras">
              {ESTRENOS.map((e) => (
                <li key={e.obra} className="obra">
                  <p className="obra__titulo">
                    <cite>{e.obra}</cite>, de {e.autor}
                  </p>
                  <p className="obra__nota">{e.nota}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="subtitulo">Solista con</h3>
            <ul className="orquestas">
              {SOLISTA_CON.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
