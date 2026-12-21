import { useEffect, useState } from 'react';
import { MENU } from '../data';
import { Enlace } from '../rutas';

export default function Cabecera({ actual }) {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e) => e.key === 'Escape' && setAbierto(false);
    const ancho = () => window.innerWidth >= 1160 && setAbierto(false);
    window.addEventListener('keydown', cerrar);
    window.addEventListener('resize', ancho);
    return () => {
      window.removeEventListener('keydown', cerrar);
      window.removeEventListener('resize', ancho);
    };
  }, [abierto]);

  return (
    <header className={`cabecera${abierto ? ' is-abierto' : ''}`}>
      <div className="cabecera__fila">
        <Enlace className="cabecera__nombre" a="/" onClick={() => setAbierto(false)}>
          Amalia Del Giudice
        </Enlace>
        <button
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
                <Enlace
                  a={m.a}
                  aria-current={actual === m.id ? 'page' : undefined}
                  onClick={() => setAbierto(false)}
                >
                  {m.nombre}
                </Enlace>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
