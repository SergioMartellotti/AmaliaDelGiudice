import { useEffect, useRef, useState } from 'react';
import { BOQUILLAS, CANAS } from '../data';

// Dos tarjetas (cañas y boquillas). Al tocar una se abre un catálogo encima de la página
// para pasar los modelos con las flechas, el teclado (← →), deslizando con el dedo o con las miniaturas.
const GRUPOS = [
  {
    id: 'canas',
    nombre: 'Cañas',
    titulo: 'Cañas para clarinete en si bemol',
    resumen: 'Seis líneas, de la Rico a la sintética VENN, en durezas de 1½ a 5.',
    ver: 'Ver las 6 cañas',
    items: CANAS,
    linea: 'las cañas',
    alt: (p) => `Caja de cañas D’Addario ${p.nombre}`,
  },
  {
    id: 'boquillas',
    nombre: 'Boquillas',
    titulo: 'Boquillas para clarinete en si bemol',
    resumen: 'Reserve y Reserve Evolution en ebonita, y Graftonite en policarbonato.',
    ver: 'Ver las 3 boquillas',
    items: BOQUILLAS,
    linea: 'la boquilla',
    alt: (p) => `Boquilla D’Addario ${p.nombre}`,
  },
];

const Flecha = ({ dir }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
);

function Catalogo({ grupo, inicio, onCerrado, onConsultar }) {
  const dlg = useRef(null);
  const toque = useRef(null);
  const [i, setI] = useState(inicio);
  const n = grupo.items.length;
  const p = grupo.items[i];
  const ir = (paso) => setI((x) => (x + paso + n) % n);

  useEffect(() => {
    if (!dlg.current.open) dlg.current.showModal();
  }, []);

  return (
    <dialog
      ref={dlg}
      className="catalogo"
      aria-labelledby="catalogo-t"
      onClose={onCerrado}
      onClick={(e) => e.target === dlg.current && dlg.current.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') ir(1);
        if (e.key === 'ArrowLeft') ir(-1);
      }}
    >
      <div className="catalogo__caja">
        <header className="catalogo__cabeza">
          <h2 id="catalogo-t" className="catalogo__titulo">
            {grupo.titulo}
          </h2>
          <button type="button" className="catalogo__cerrar" onClick={() => dlg.current.close()} aria-label="Cerrar">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div
          className="catalogo__escena"
          onTouchStart={(e) => {
            toque.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (toque.current == null) return;
            const dx = e.changedTouches[0].clientX - toque.current;
            toque.current = null;
            if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
          }}
        >
          <div className="catalogo__visor">
            <div className="catalogo__foto" key={p.nombre}>
              <img src={p.foto} alt={grupo.alt(p)} width="640" height="640" />
            </div>
            <button type="button" className="catalogo__flecha catalogo__flecha--ant" onClick={() => ir(-1)} aria-label="Modelo anterior">
              <Flecha dir={-1} />
            </button>
            <button type="button" className="catalogo__flecha catalogo__flecha--sig" onClick={() => ir(1)} aria-label="Modelo siguiente">
              <Flecha dir={1} />
            </button>
          </div>
          <div className="catalogo__datos" aria-live="polite">
            <p className="producto__tipo">{p.tipo}</p>
            <h3 className="catalogo__nombre">{p.nombre}</h3>
            <p className="producto__texto">{p.texto}</p>
            <p className="producto__medidas">{p.medidas}</p>
            <div className="catalogo__accion">
              <button
                type="button"
                className="boton"
                onClick={() => onConsultar(`Hola, Amalia. Quiero consultar por ${grupo.linea} ${p.nombre} de D’Addario.`)}
              >
                Consultar por {p.nombre}
              </button>
              {/* PROVISORIO: precio por confirmar con Amalia */}
              <span className="producto__precio">Precio a consultar</span>
            </div>
          </div>
        </div>

        <footer className="catalogo__pie">
          <span className="catalogo__cuenta">
            {i + 1} de {n}
          </span>
          <ul className="catalogo__minis">
            {grupo.items.map((m, k) => (
              <li key={m.nombre}>
                <button
                  type="button"
                  className="catalogo__mini"
                  aria-current={k === i ? 'true' : undefined}
                  onClick={() => setI(k)}
                >
                  <img src={m.foto} alt="" width="640" height="640" loading="lazy" />
                  <span>{m.nombre}</span>
                </button>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </dialog>
  );
}

export default function Canas({ onPedir }) {
  const [abierto, setAbierto] = useState(null);
  const volver = useRef(null);

  const abrir = (grupo, e) => {
    volver.current = e.currentTarget;
    setAbierto(grupo);
  };
  const cerrado = () => {
    setAbierto(null);
    volver.current?.focus();
  };
  // Al consultar se cierra el catálogo y la página baja al formulario, que queda con el foco.
  const consultar = (mensaje) => {
    volver.current = null;
    document.querySelector('.catalogo')?.close();
    onPedir('canas', mensaje);
  };

  return (
    <section id="equipamiento" className="seccion seccion--gris" aria-labelledby="canas-t">
      <div className="contenedor">
        <div className="tienda__cabeza">
          <div>
            <h1 id="canas-t" className="titulo" tabIndex={-1}>
              Equipamiento
            </h1>
            <p className="intro">
              Cañas y boquillas D’Addario para clarinete. Amalia es especialista de producto de D’Addario Woodwinds para
              América Latina: las vende y te ayuda a elegir las que van con tu instrumento.
            </p>
          </div>
          <div className="asesoria">
            <h2 className="asesoria__titulo">¿No sabés cuál elegir?</h2>
            <p>
              Contale a Amalia qué clarinete, boquilla y dureza usás hoy, y te recomienda el corte y la dureza para probar.
            </p>
            <button
              type="button"
              className="boton"
              onClick={() =>
                onPedir('canas', 'Hola, Amalia. Quiero que me ayudes a elegir caña y boquilla. Hoy toco con: ')
              }
            >
              Pedir asesoramiento
            </button>
          </div>
        </div>

        <div className="vitrina">
          {GRUPOS.map((g) => (
            <button
              key={g.id}
              type="button"
              className="vitrina__grupo"
              aria-haspopup="dialog"
              onClick={(e) => abrir(g, e)}
            >
              <span className={`vitrina__fotos vitrina__fotos--${g.id}`} aria-hidden="true">
                {g.items.slice(0, 3).map((p) => (
                  <img key={p.nombre} src={p.foto} alt="" width="640" height="640" loading="lazy" />
                ))}
              </span>
              <span className="vitrina__texto">
                <span className="vitrina__nombre">{g.nombre}</span>
                <span className="vitrina__resumen">{g.resumen}</span>
                <span className="vitrina__ver">{g.ver}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {abierto && <Catalogo grupo={abierto} inicio={0} onCerrado={cerrado} onConsultar={consultar} />}
    </section>
  );
}
