import { useLayoutEffect, useRef, useState } from 'react';

// Movimiento del sitio. El efecto está en styles.css (busca «movimiento»); acá solo se decide cuándo.
// Se mueven nada más que las imágenes: las fotos, las tapas y los videos se asientan en su marco al llegar a
// ellos, con el mismo gesto que el retrato de la portada. Los textos están siempre quietos y a la vista.
// Con «reducir movimiento» activado en el sistema no se anima nada.

// la portada tiene su propia entrada
const MARCOS = '.foto:not(.portada__foto), .tapa:not(.tapa--chica), .video__marco';

const PASO = 80; // ms entre las imágenes que aparecen juntas (por ejemplo, las tapas de una fila)
const MAXIMO = 4; // a partir de la quinta, todas con la misma demora

export const conMovimiento = () =>
  typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Para los desplazamientos hechos desde JS: el navegador no los corta solo cuando se pide reducir el movimiento.
export const desplazamiento = () => (conMovimiento() ? 'smooth' : 'instant');

// Se llama una vez, antes del primer render: marca la página para que el CSS espere a las imágenes, y pone en
// marcha la entrada de la portada, que se ve solo la primera vez.
export function prepararMovimiento() {
  if (!conMovimiento()) return;
  const raiz = document.documentElement;
  raiz.classList.add('anima', 'entrada');
  setTimeout(() => raiz.classList.remove('entrada'), 2600);
}

// Avisa cuándo terminó de cargar una imagen (también si ya estaba guardada, o si falló y hay que mostrar su texto).
// Devuelve el valor para data-cargada, que va en el marco, y lo que hay que ponerle al <img>.
export function useCarga() {
  const imagen = useRef(null);
  const [cargada, setCargada] = useState(false);
  useLayoutEffect(() => {
    if (imagen.current?.complete && imagen.current.naturalWidth) setCargada(true);
  }, []);
  const lista = () => setCargada(true);
  return [cargada || undefined, { ref: imagen, onLoad: lista, onError: lista }];
}

// Después de cada cambio de página: muestra las imágenes a medida que entran en pantalla.
export function useAparecer(contenedor, ruta, vez) {
  useLayoutEffect(() => {
    const raiz = contenedor.current;
    if (!raiz || !document.documentElement.classList.contains('anima')) return undefined;
    const marcos = [...raiz.querySelectorAll(MARCOS)];

    // al cambiar de página, lo que ya está a la vista llega con ella: solo se aclara, sin entrar por su cuenta
    if (vez > 0) {
      marcos.forEach((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        if (top < window.innerHeight && bottom > 0) el.classList.add('visible', 'quieta');
      });
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        // las que entran juntas aparecen una tras otra, en el orden en que se leen
        const nuevas = entradas
          .filter((e) => e.isIntersecting)
          .map((e) => e.target)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return Math.round(ra.top - rb.top) || ra.left - rb.left;
          });
        nuevas.forEach((el, i) => {
          el.style.setProperty('--retraso', `${Math.min(i, MAXIMO) * PASO}ms`);
          el.classList.add('visible');
          observador.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    marcos.filter((el) => !el.classList.contains('visible')).forEach((el) => observador.observe(el));
    return () => observador.disconnect();
    // "vez" se lee en el momento del cambio: repetir un link de la misma página no tiene que revisar nada
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contenedor, ruta]);
}
