// Foto en varios anchos, guardada como public/img/<base>-<ancho>.jpg.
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
  return (
    <figure className={`foto ${className}`}>
      <img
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
