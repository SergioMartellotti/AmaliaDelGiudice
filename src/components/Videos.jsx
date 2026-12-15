import { useState } from 'react';
import { VIDEOS, YOUTUBE } from '../data';

// Cada video muestra su miniatura y recién al tocarlo carga el reproductor de YouTube (sin cookies).
function Video({ video }) {
  const [activo, setActivo] = useState(false);
  return (
    <li className="video">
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
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt=""
              width="480"
              height="360"
              loading="lazy"
            />
            <span className="video__play" aria-hidden="true" />
            <span className="oculto">Reproducir: {video.titulo}</span>
          </button>
        )}
      </div>
      <h3 className="video__titulo">{video.titulo}</h3>
      <p className="video__dato">{video.con ? `${video.con}. ${video.duracion}` : video.duracion}</p>
    </li>
  );
}

export default function Videos() {
  return (
    <section id="videos" className="seccion seccion--oscura" aria-labelledby="videos-t">
      <div className="contenedor">
        <div className="cabeza">
          <h2 id="videos-t" className="titulo">
            Videos
          </h2>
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
