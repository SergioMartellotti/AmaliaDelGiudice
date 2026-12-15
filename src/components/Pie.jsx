import { CREDITOS, FOTOS_DE_AMALIA, MENU, REDES } from '../data';
import { Enlace } from '../rutas';

export default function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor">
        <div className="pie__fila">
          <div>
            <p className="pie__nombre">Amalia Del Giudice</p>
            <p className="pie__lugar">Clarinetista en La Plata y Buenos Aires</p>
          </div>
          <nav aria-label="Secciones del pie">
            <ul className="pie__menu">
              {MENU.map((m) => (
                <li key={m.id}>
                  <Enlace a={m.a}>{m.nombre}</Enlace>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="pie__redes">
            {REDES.map((r) => (
              <li key={r.nombre}>
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="pie__base">
          <p>© 2026 Amalia Del Giudice</p>
          <details className="pie__creditos">
            <summary>Créditos de las fotos</summary>
            <ul>
              {FOTOS_DE_AMALIA.map((c) => (
                <li key={c.foto}>
                  {c.foto}: {c.pagina ? 'publicada por ' : ''}
                  {c.pagina ? (
                    <a href={c.pagina} target="_blank" rel="noreferrer">
                      {c.fuente}
                    </a>
                  ) : (
                    c.fuente
                  )}
                  .
                </li>
              ))}
              <li>
                Fotos de las cañas y boquillas: publicadas por{' '}
                <a href="https://www.daddario.com/collections/clarinet-reeds" target="_blank" rel="noreferrer">
                  D’Addario Woodwinds
                </a>
                .
              </li>
              {CREDITOS.map((c) => (
                <li key={c.pagina}>
                  <a href={c.pagina} target="_blank" rel="noreferrer">
                    {c.foto}
                  </a>
                  , de {c.autor} (
                  <a href={c.licenciaUrl} target="_blank" rel="noreferrer">
                    {c.licencia}
                  </a>
                  ), vía Wikimedia Commons.
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
