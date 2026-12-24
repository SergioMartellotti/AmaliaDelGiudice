import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { PAGINAS, SITIO } from './paginas';
import { Enlace, ir, useRuta } from './rutas';
import { desplazamiento, useAparecer } from './aparecer';
import Cabecera from './components/Cabecera';
import Inicio from './components/Inicio';
import Biografia from './components/Biografia';
import Orquestas from './components/Orquestas';
import Discos from './components/Discos';
import Videos from './components/Videos';
import Clases from './components/Clases';
import Marcas from './components/Marcas';
import Canas from './components/Canas';
import Pie from './components/Pie';

function NoEncontrada() {
  return (
    <section className="seccion" aria-labelledby="pagina-t">
      <div className="contenedor">
        <h1 id="pagina-t" className="titulo" tabIndex={-1}>
          Esta página no existe
        </h1>
        <p className="intro">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
        <div className="acciones">
          <Enlace className="boton" a="/">
            Ir al inicio
          </Enlace>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const { ruta, vez, atras } = useRuta();
  const enInicio = ruta === '';
  const [pedido, setPedido] = useState(null);
  const anterior = useRef(ruta);
  const principal = useRef(null);

  // Los botones de clases y equipamiento llevan al formulario de contacto (en el inicio) con el motivo ya elegido.
  const pedir = useCallback(
    (motivo, mensaje) => {
      setPedido({ motivo, mensaje, vez: Date.now() });
      if (enInicio) document.getElementById('contacto')?.scrollIntoView({ behavior: desplazamiento(), block: 'start' });
      else ir('/#contacto');
    },
    [enInicio],
  );

  // Después de cada navegación: si hay #sección, va a esa sección; si cambió de página, arriba de todo.
  useLayoutEffect(() => {
    const cambioDePagina = anterior.current !== ruta;
    anterior.current = ruta;
    const pagina = PAGINAS[ruta];
    document.title = enInicio ? SITIO.titulo : `${pagina?.titulo ?? 'Página no encontrada'} | Amalia Del Giudice`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pagina?.descripcion ?? SITIO.descripcion);
    if (atras && !cambioDePagina) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const destino = id && document.getElementById(id);
    // al cambiar de página el salto es inmediato; dentro de la misma página, el desplazamiento suave de siempre
    const behavior = cambioDePagina || vez === 0 ? 'instant' : desplazamiento();
    if (destino) destino.scrollIntoView({ behavior, block: 'start' });
    else if (cambioDePagina) window.scrollTo({ top: 0, behavior: 'instant' });
    else if (vez > 0) window.scrollTo({ top: 0, behavior }); // el nombre del menú, ya en el inicio
    // el lector de pantalla y el teclado siguen desde el título de la página nueva, o de la sección a la que se fue
    const lugar = destino || (cambioDePagina && principal.current);
    if (lugar) lugar.querySelector('h1, h2')?.focus({ preventScroll: true });
  }, [ruta, vez, atras, enInicio]);

  // las imágenes de cada página se asientan al llegar a ellas (después de subir, para saber cuáles ya están a la vista)
  useAparecer(principal, ruta, vez);

  let pagina;
  if (enInicio) pagina = <Inicio pedido={pedido} />;
  else if (ruta === 'biografia') pagina = <Biografia />;
  else if (ruta === 'orquestas-y-ensambles') pagina = <Orquestas onPedir={pedir} />;
  else if (ruta === 'discos') pagina = <Discos />;
  else if (ruta === 'videos') pagina = <Videos />;
  else if (ruta === 'clases') pagina = <Clases onPedir={pedir} />;
  else if (ruta === 'marcas') pagina = <Marcas />;
  else if (ruta === 'equipamiento') pagina = <Canas onPedir={pedir} />;
  else pagina = <NoEncontrada />;

  return (
    <>
      <a className="saltar" href="#contenido">
        Ir al contenido
      </a>
      <Cabecera actual={ruta} />
      <main id="contenido" ref={principal} tabIndex={-1}>
        {pagina}
      </main>
      <Pie />
    </>
  );
}
