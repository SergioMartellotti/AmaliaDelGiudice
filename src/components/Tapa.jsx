import { useRef, useState } from 'react';

const NOMBRES = ['Tapa', 'Contratapa'];
const CARPETA = `${import.meta.env.BASE_URL}img/discos/`;

function Imagen({ t, alt, sizes }) {
  return (
    <img
      src={`${CARPETA}${t.foto}-320.jpg`}
      srcSet={`${CARPETA}${t.foto}-320.jpg 320w, ${CARPETA}${t.foto}-${t.ancho}.jpg ${t.ancho}w`}
      sizes={sizes}
      alt={alt}
      width={t.ancho}
      height={t.alto ?? t.ancho}
      className={t.alto && t.alto !== t.ancho ? 'tapa__entera' : undefined}
      loading="lazy"
      decoding="async"
    />
  );
}

// Tapa y contratapa: se deslizan con el dedo o el trackpad, o se cambian con la flecha.
function TapaDoble({ disco, sizes }) {
  const pista = useRef(null);
  const [cara, setCara] = useState(0);
  const ultima = disco.tapas.length - 1;
  const destino = cara < ultima ? cara + 1 : 0;

  function ir(n) {
    const el = pista.current;
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: n * el.clientWidth, behavior: quieto ? 'auto' : 'smooth' });
  }

  return (
    <div className="tapa tapa--doble">
      <div
        className="tapa__pista"
        ref={pista}
        onScroll={(e) => setCara(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {disco.tapas.map((t, n) => (
          <Imagen key={t.foto} t={t} sizes={sizes} alt={`${NOMBRES[n] ?? 'Imagen'} del disco ${disco.titulo}`} />
        ))}
      </div>
      <button
        type="button"
        className={`tapa__girar${destino < cara ? ' tapa__girar--volver' : ''}`}
        onClick={() => ir(destino)}
        aria-label={`Ver ${(NOMBRES[destino] ?? 'imagen').toLowerCase()} de ${disco.titulo}`}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <span className="tapa__puntos" aria-hidden="true">
        {disco.tapas.map((t, n) => (
          <span key={t.foto} className={n === cara ? 'activo' : undefined} />
        ))}
      </span>
    </div>
  );
}

// La tapa de un disco: la imagen real si ya está en data.js, o una tapa tipográfica provisoria.
export default function Tapa({ disco, chica = false, sizes = '(max-width: 899px) 50vw, 280px' }) {
  const tapas = disco.tapas ?? [];
  if (tapas.length > 1 && !chica) return <TapaDoble disco={disco} sizes={sizes} />;
  if (tapas.length) {
    return (
      <span className={`tapa${chica ? ' tapa--chica' : ''}`}>
        <Imagen t={tapas[0]} sizes={chica ? '64px' : sizes} alt={chica ? '' : `Tapa del disco ${disco.titulo}`} />
      </span>
    );
  }
  return (
    <span
      className={`tapa${chica ? ' tapa--chica' : ''} tapa--provisoria tapa--${disco.estilo}`}
      style={{ '--fondo': disco.fondo, '--tinta': disco.tinta }}
      aria-hidden="true"
    >
      <span className="tapa__con">{disco.con}</span>
      <span className="tapa__titulo">{disco.titulo}</span>
      <span className="tapa__anio">{disco.anio}</span>
    </span>
  );
}
