import { useLayoutEffect } from 'react';

// Movimiento del sitio. Todo el efecto visual está en styles.css (busca «movimiento»); acá solo se decide
// qué bloques aparecen y cuándo. Con «reducir movimiento» activado en el sistema no se anima nada.

// Los bloques que aparecen al llegar a ellos (o al entrar a la página, si ya están a la vista).
// Si un bloque está dentro de otro de la lista, se anima solo el de afuera.
const BLOQUES = [
  '.seccion .titulo',
  '.seccion .intro',
  '.cabeza > .enlace',
  '.resumen__foto',
  '.resumen__texto > *',
  '.bio__texto > *',
  '.bio__foto',
  '.conjuntos__foto',
  '.ensamble',
  '.estrenos .subtitulo',
  '.obra',
  '.orquestas li',
  '.disco',
  '.destacado',
  '.video',
  '.logos li',
  '.ofrece__item',
  '.par__foto',
  '.clase',
  '.seccion .boton',
  '.marcas-par__foto',
  '.marca',
  '.tienda__cabeza p',
  '.asesoria',
  '.vitrina__grupo',
  '.contacto > *',
].join(', ');

const PASO = 90; // ms entre bloques que aparecen juntos (por ejemplo, las tapas de una fila)
const MAXIMO = 6; // a partir del sexto, todos con la misma demora

export const conMovimiento = () =>
  typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Se llama una vez, antes del primer render: marca la página para que el CSS oculte los bloques hasta que
// aparezcan, y pone en marcha la entrada de la portada, que se ve solo la primera vez.
export function prepararMovimiento() {
  if (!conMovimiento()) return;
  const raiz = document.documentElement;
  raiz.classList.add('anima', 'entrada');
  setTimeout(() => raiz.classList.remove('entrada'), 2600);
}

// Después de cada cambio de página: busca los bloques nuevos y los muestra a medida que entran en pantalla.
export function useAparecer(contenedor, clave) {
  useLayoutEffect(() => {
    const raiz = contenedor.current;
    if (!raiz || !document.documentElement.classList.contains('anima')) return undefined;

    const todos = [...raiz.querySelectorAll(BLOQUES)];
    const bloques = todos.filter((el) => !todos.some((otro) => otro !== el && otro.contains(el)));
    bloques.forEach((el) => el.setAttribute('data-aparecer', ''));

    const observador = new IntersectionObserver(
      (entradas) => {
        // los que entran juntos aparecen uno tras otro, en el orden en que se leen
        const nuevos = entradas
          .filter((e) => e.isIntersecting)
          .map((e) => e.target)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return Math.round(ra.top - rb.top) || ra.left - rb.left;
          });
        nuevos.forEach((el, i) => {
          el.style.setProperty('--retraso', `${Math.min(i, MAXIMO) * PASO}ms`);
          el.classList.add('visible');
          observador.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    bloques.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, [contenedor, clave]);
}
