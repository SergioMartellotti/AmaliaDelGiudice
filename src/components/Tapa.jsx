const CARPETA = `${import.meta.env.BASE_URL}img/discos/`;

// La tapa de un disco: la imagen real si ya está en data.js, o una tapa tipográfica provisoria.
export default function Tapa({ disco, chica = false, sizes = '(max-width: 899px) 50vw, 280px' }) {
  const t = disco.tapa;
  if (t) {
    return (
      <span className={`tapa${chica ? ' tapa--chica' : ''}`}>
        <img
          src={`${CARPETA}${t.foto}-320.jpg`}
          srcSet={`${CARPETA}${t.foto}-320.jpg 320w, ${CARPETA}${t.foto}-${t.ancho}.jpg ${t.ancho}w`}
          sizes={chica ? '64px' : sizes}
          alt={chica ? '' : `Tapa del disco ${disco.titulo}`}
          width={t.ancho}
          height={t.ancho}
          loading="lazy"
          decoding="async"
        />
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
