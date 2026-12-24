import { useState } from 'react';
import { useCarga } from '../aparecer';
import { VIDEOS, YOUTUBE } from '../data';
import { Enlace, Externo } from '../rutas';

const TAPAS = `${import.meta.env.BASE_URL}img/discos/`;

// Lo que se ve antes de tocar un video: una de las imágenes que publica YouTube, o la tapa del disco si es solo audio.
function Cuadro({ video, grande, prioridad, imagen }) {
  if (video.tapa) {
    return <img {...imagen} className="video__tapa" src={`${TAPAS}${video.tapa}-640.jpg`} alt="" width="640" height="640" loading="lazy" />;
  }
  const cual = video.cuadro ?? 'default';
  const direccion = (tamano) => `https://i.ytimg.com/vi/${video.id}/${tamano}${cual}.jpg`;
  return (
    <img
      {...imagen}
      className={video.ampliada ? 'video__ampliada' : undefined}
      src={direccion('sd')}
      srcSet={`${direccion('sd')} 640w, ${direccion('maxres')} 1280w`}
      sizes={grande ? '(max-width: 899px) 100vw, 780px' : '(max-width: 620px) 100vw, 380px'}
      alt=""
      width="1280"
      height="720"
      loading={prioridad ? 'eager' : 'lazy'}
    />
  );
}

// al darle play con el teclado, el foco sigue en el reproductor
const enfocar = (marco) => marco?.focus({ preventScroll: true });

// Cada video muestra su cuadro y recién al tocarlo carga el reproductor de YouTube (sin cookies).
// "como" es la etiqueta que lo envuelve (li en la lista, div suelto) y "Titulo" la del nombre de la obra.
function Video({ video, como: Caja = 'li', Titulo = 'h2', grande = false, prioridad = false }) {
  const [activo, setActivo] = useState(false);
  const [cargada, imagen] = useCarga();
  const nombre = `${video.autor}, ${video.obra}${video.yMas ?? ''}`;
  return (
    <Caja className={`video${grande ? ' video--grande' : ''}`}>
      <div className="video__marco" data-cargada={cargada} data-viaja={`video-${video.id}`}>
        {activo ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={nombre}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            ref={enfocar}
          />
        ) : (
          <button type="button" className="video__boton" onClick={() => setActivo(true)}>
            <Cuadro video={video} grande={grande} prioridad={prioridad} imagen={imagen} />
            <span className="video__play" aria-hidden="true" />
            <span className="oculto">Reproducir: {nombre}</span>
          </button>
        )}
      </div>
      <div className="video__datos">
        <Titulo className="video__obra">
          <cite>{video.obra}</cite>
          {video.yMas}
        </Titulo>
        <p className="video__autor">{video.autor}</p>
        <p className="video__dato">
          {video.dato}. {video.duracion}
        </p>
      </div>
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
          <Enlace className="enlace enlace--solo" a="/videos" lleva={`video-${primero.id}`}>
            Ver más videos
          </Enlace>
        </div>
        <Video video={primero} como="div" Titulo="h3" grande />
      </div>
    </section>
  );
}

export default function Videos() {
  const [primero, ...otros] = VIDEOS;
  return (
    <section id="videos" className="seccion seccion--oscura" aria-labelledby="videos-t">
      <div className="contenedor">
        <div className="cabeza">
          <h1 id="videos-t" className="titulo" tabIndex={-1}>
            Videos
          </h1>
          <Externo className="enlace enlace--solo" href={YOUTUBE}>
            Ver su canal de YouTube
          </Externo>
        </div>
        <Video video={primero} como="div" grande prioridad />
        <ul className="videos">
          {otros.map((v) => (
            <Video key={v.id} video={v} />
          ))}
        </ul>
      </div>
    </section>
  );
}
