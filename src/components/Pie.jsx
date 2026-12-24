import { CREDITOS, FOTOS_DE_AMALIA, MENU, REDES } from '../data';
import { Enlace, Externo } from '../rutas';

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
                <Externo href={r.url}>{r.nombre}</Externo>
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
                  {c.pagina ? <Externo href={c.pagina}>{c.fuente}</Externo> : c.fuente}.
                </li>
              ))}
              <li>
                Fotos de las cañas y boquillas: publicadas por{' '}
                <Externo href="https://www.daddario.com/collections/clarinet-reeds">D’Addario Woodwinds</Externo>.
              </li>
              {CREDITOS.map((c) => (
                <li key={c.pagina}>
                  <Externo href={c.pagina}>{c.foto}</Externo>, de {c.autor} (<Externo href={c.licenciaUrl}>{c.licencia}</Externo>), vía
                  Wikimedia Commons.
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
