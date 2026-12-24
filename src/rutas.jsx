import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { conMovimiento } from './aparecer';

// Un enrutador mínimo con la History API: /discos, /videos, etc., sin recargar la página.
// BASE es '' en desarrollo y '/AmaliaDelGiudice' en GitHub Pages.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const EVENTO = 'cambio-de-ruta';

// '' para el inicio, 'discos' para /discos
function leerRuta() {
  let p = window.location.pathname;
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length);
  return p.replace(/^\/+|\/+$/g, '');
}

// '/discos' → '/AmaliaDelGiudice/discos'; '/#contacto' → '/AmaliaDelGiudice/#contacto'
export const href = (destino) => BASE + destino;

// "viajera": la imagen que pasa de una página a la otra (ver «lleva» en Enlace)
export function ir(destino, viajera) {
  window.history.pushState(null, '', href(destino));
  window.dispatchEvent(new CustomEvent(EVENTO, { detail: viajera }));
}

// La misma imagen en la página nueva, si está a la vista: si quedó más abajo, no hay a dónde llevarla.
function buscarViajera(vieja) {
  const nombre = vieja?.dataset.viaja;
  const nueva = nombre && document.querySelector(`main [data-viaja="${nombre}"]`);
  if (!nueva) return null;
  const { top, bottom } = nueva.getBoundingClientRect();
  return top < window.innerHeight && bottom > 0 ? nueva : null;
}

// Cambia de página con un fundido (View Transitions del navegador; el efecto está en styles.css). La imagen que
// se tocó viaja hasta su lugar en la página nueva. Donde no existe la función, la página cambia en el momento.
function conFundido(cambiar, vieja) {
  let nueva = null;
  if (vieja) vieja.style.viewTransitionName = 'viajera';
  const paso = document.startViewTransition(() => {
    if (vieja) vieja.style.viewTransitionName = '';
    flushSync(cambiar);
    nueva = buscarViajera(vieja);
    if (nueva) nueva.style.viewTransitionName = 'viajera';
  });
  // si se navega de nuevo antes de que termine, el navegador corta la transición y avisa con un error que no importa
  paso.ready.catch(() => {});
  paso.finished.finally(() => {
    if (nueva) nueva.style.viewTransitionName = '';
  });
}

// Devuelve la ruta actual y un número que cambia en cada navegación (también si se repite el mismo link).
export function useRuta() {
  const [estado, setEstado] = useState(() => ({ ruta: leerRuta(), vez: 0, atras: false }));
  useEffect(() => {
    let actual = leerRuta();
    const navegar = (atras) => {
      const ruta = leerRuta();
      actual = ruta;
      setEstado((e) => ({ ruta, vez: e.vez + 1, atras }));
    };
    const avanzar = (e) => {
      const cambia = leerRuta() !== actual;
      if (cambia && document.startViewTransition && conMovimiento()) conFundido(() => navegar(false), e.detail);
      else navegar(false);
    };
    // volver atrás es inmediato: el navegador repone el lugar donde estaba la página
    const volver = () => navegar(true);
    window.addEventListener(EVENTO, avanzar);
    window.addEventListener('popstate', volver);
    return () => {
      window.removeEventListener(EVENTO, avanzar);
      window.removeEventListener('popstate', volver);
    };
  }, []);
  return estado;
}

// Un link interno: navega sin recargar, salvo que se abra en otra pestaña (Ctrl, Cmd, rueda del mouse).
// "lleva" es el nombre (data-viaja) de la imagen que acompaña a la página siguiente; si está dentro del link, no hace falta.
export function Enlace({ a, lleva, onClick, ...resto }) {
  return (
    <a
      href={href(a)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        ir(a, lleva ? document.querySelector(`main [data-viaja="${lleva}"]`) : e.currentTarget.querySelector('[data-viaja]'));
      }}
      {...resto}
    />
  );
}

// Un link a otro sitio: se abre en una pestaña aparte y lo avisa a los lectores de pantalla.
export function Externo({ children, ...resto }) {
  return (
    <a target="_blank" rel="noreferrer" {...resto}>
      {children}
      <span className="oculto"> (se abre en otra pestaña)</span>
    </a>
  );
}
