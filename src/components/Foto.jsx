import { useEffect, useRef, useState } from 'react';

// Foto en varios anchos, guardada como public/img/<base>-<ancho>.jpg.
// Cuando la imagen terminó de cargar, el marco lleva data-cargada (la entrada de la portada espera a eso).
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
}) {
  const medio = anchos[Math.min(1, anchos.length - 1)];
  const imagen = useRef(null);
  const [cargada, setCargada] = useState(false);
  useEffect(() => {
    if (imagen.current?.complete && imagen.current.naturalWidth) setCargada(true);
  }, []);
  return (
    <figure className={`foto ${className}`} data-cargada={cargada || undefined}>
      <img
        ref={imagen}
        onLoad={() => setCargada(true)}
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
    </figure>
  );
}
