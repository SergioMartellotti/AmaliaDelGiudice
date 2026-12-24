import { useEffect, useRef, useState } from 'react';
import { MENU } from '../data';
import { Enlace } from '../rutas';

export default function Cabecera({ actual }) {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef(null);
  const cerrar = () => setAbierto(false);

  useEffect(() => {
    if (!abierto) return undefined;
    const tecla = (e) => {
      if (e.key !== 'Escape') return;
      cerrar();
      boton.current?.focus();
    };
    const ancho = () => window.innerWidth >= 1160 && cerrar();
    window.addEventListener('keydown', tecla);
    window.addEventListener('resize', ancho);
    return () => {
      window.removeEventListener('keydown', tecla);
      window.removeEventListener('resize', ancho);
    };
  }, [abierto]);

  return (
    <header
      className={`cabecera${abierto ? ' is-abierto' : ''}`}
      // con el teclado: al pasar del último ítem, el menú se cierra para no tapar lo que sigue
      onBlur={(e) => abierto && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && cerrar()}
    >
      {/* tocar afuera cierra el menú, sin activar lo que haya debajo */}
      <div className="cabecera__velo" onClick={cerrar} />
      <div className="cabecera__fila">
        <Enlace className="cabecera__nombre" a="/" onClick={cerrar}>
          Amalia Del Giudice
        </Enlace>
        <button
          ref={boton}
          type="button"
          className="cabecera__boton"
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((a) => !a)}
        >
          {abierto ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="menu-principal" className="menu" aria-label="Principal">
          <ul>
            {MENU.map((m) => (
              <li key={m.id}>
                <Enlace a={m.a} aria-current={actual === m.id ? 'page' : undefined} onClick={cerrar}>
                  {m.nombre}
                  {/* la línea de la página actual: al cambiar de página se desliza de un ítem al otro */}
                  {actual === m.id && <span className="menu__marca" />}
                </Enlace>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
