import { useCarga } from '../aparecer';

const CARPETA = `${import.meta.env.BASE_URL}img/discos/`;

// La tapa de un disco o, si todavía no está en data.js, su título sobre gris.
export default function Tapa({ disco, chica = false, prioridad = false, sizes = '(max-width: 699px) 50vw, 280px' }) {
  const t = disco.tapa;
  const [cargada, imagen] = useCarga();
  const clase = `tapa${chica ? ' tapa--chica' : ''}`;
  if (!t) {
    return (
      <span className={`${clase} tapa--sin-foto`} aria-hidden="true">
        {disco.titulo}
      </span>
    );
  }
  return (
    <span className={clase} data-cargada={cargada} data-viaja={`tapa-${t.foto}`}>
      <img
        {...imagen}
        src={`${CARPETA}${t.foto}-320.jpg`}
        srcSet={`${CARPETA}${t.foto}-320.jpg 320w, ${CARPETA}${t.foto}-${t.ancho}.jpg ${t.ancho}w`}
        sizes={chica ? '64px' : sizes}
        alt={chica ? '' : `Tapa del disco ${disco.titulo}`}
        width={t.ancho}
        height={t.ancho}
        loading={prioridad ? 'eager' : 'lazy'}
        decoding="async"
      />
    </span>
  );
}
