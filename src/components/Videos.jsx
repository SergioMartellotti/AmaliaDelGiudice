import { useState } from 'react';
import { VIDEOS, YOUTUBE } from '../data';
import { Enlace } from '../rutas';

// Cada video muestra su miniatura y recién al tocarlo carga el reproductor de YouTube (sin cookies).
// "como" es la etiqueta que lo envuelve (li en la lista, div suelto en el inicio) y "Titulo" la del título.
function Video({ video, como: Caja = 'li', Titulo = 'h2', grande = false }) {
  const [activo, setActivo] = useState(false);
  return (
    <Caja className={`video${grande ? ' video--grande' : ''}`}>
      <div className="video__marco">
        {activo ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.titulo}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video__boton" onClick={() => setActivo(true)}>
            <img
              src={`https://i.ytimg.com/vi/${video.id}/${grande ? 'maxresdefault' : 'hqdefault'}.jpg`}
              alt=""
              width={grande ? 1280 : 480}
              height={grande ? 720 : 360}
              loading="lazy"
              onLoad={(e) => {
                // si un video no tiene miniatura en alta, YouTube devuelve un gris de 120 px: se usa la común
                if (grande && e.currentTarget.naturalWidth <= 120) e.currentTarget.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
              }}
            />
            <span className="video__play" aria-hidden="true" />
            <span className="oculto">Reproducir: {video.titulo}</span>
          </button>
        )}
      </div>
      <Titulo className="video__titulo">{video.titulo}</Titulo>
      <p className="video__dato">{video.con ? `${video.con}. ${video.duracion}` : video.duracion}</p>
    </Caja>
  );
}

// En el inicio: un solo video y el paso a la página de videos.
export function VideoDestacado() {
  const [primero] = VIDEOS;
  return (
    <section id="video" className="seccion seccion--oscura" aria-labelledby="video-t">
      <div className="contenedor">
        <div className="cabeza">
          <h2 id="video-t" className="titulo">
            Videos
          </h2>
          <Enlace className="enlace" a="/videos">
            Ver más videos
          </Enlace>
        </div>
        <div className="destacado">
          <Video video={primero} como="div" Titulo="h3" grande />
        </div>
      </div>
    </section>
  );
}

export default function Videos() {
  return (
    <section id="videos" className="seccion seccion--oscura" aria-labelledby="videos-t">
      <div className="contenedor">
        <div className="cabeza">
          <h1 id="videos-t" className="titulo" tabIndex={-1}>
            Videos
          </h1>
          <a className="enlace" href={YOUTUBE} target="_blank" rel="noreferrer">
            Ver todos en YouTube
          </a>
        </div>
        <ul className="videos">
          {VIDEOS.map((v) => (
            <Video key={v.id} video={v} />
          ))}
        </ul>
      </div>
    </section>
  );
}
