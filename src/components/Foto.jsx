import { useCarga } from '../aparecer';

// Foto en varios anchos, guardada como public/img/<base>-<ancho>.jpg.
// Cuando la imagen terminó de cargar, el marco lleva data-cargada: recién ahí se muestra (nunca un marco vacío).
// "viaja" es el nombre con el que la foto pasa a la página siguiente (ver «lleva» en rutas.jsx).
export default function Foto({
  base,
  alt,
  ancho,
  alto,
  sizes,
  anchos = [500, 960, 1280],
  posicion = '50% 50%',
  className = '',
  prioridad = false,
  viaja,
  como: Marco = 'figure',
}) {
  const medio = anchos[Math.min(1, anchos.length - 1)];
  const [cargada, imagen] = useCarga();
  return (
    <Marco className={`foto ${className}`} data-cargada={cargada} data-viaja={viaja}>
      <img
        {...imagen}
        src={`${import.meta.env.BASE_URL}img/${base}-${medio}.jpg`}
        srcSet={anchos.map((w) => `${import.meta.env.BASE_URL}img/${base}-${w}.jpg ${w}w`).join(', ')}
        sizes={sizes}
        width={ancho}
        height={alto}
        alt={alt}
        loading={prioridad ? 'eager' : 'lazy'}
        fetchPriority={prioridad ? 'high' : undefined}
        decoding="async"
        style={{ objectPosition: posicion }}
      />
    </Marco>
  );
}
