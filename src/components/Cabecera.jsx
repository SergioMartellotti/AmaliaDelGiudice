import { useEffect, useState } from 'react';
import { MENU } from '../data';

export default function Cabecera({ actual }) {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e) => e.key === 'Escape' && setAbierto(false);
    const ancho = () => window.innerWidth >= 900 && setAbierto(false);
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
        <a className="cabecera__nombre" href="#inicio" onClick={() => setAbierto(false)}>
          Amalia Del Giudice
        </a>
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
                <a
                  href={`#${m.id}`}
                  aria-current={actual === m.id ? 'location' : undefined}
                  onClick={() => setAbierto(false)}
                >
                  {m.nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
