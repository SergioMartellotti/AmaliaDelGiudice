import { useEffect, useState } from 'react';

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

export function ir(destino) {
  window.history.pushState(null, '', href(destino));
  window.dispatchEvent(new Event(EVENTO));
}

// Devuelve la ruta actual y un número que cambia en cada navegación (también si se repite el mismo link).
export function useRuta() {
  const [estado, setEstado] = useState(() => ({ ruta: leerRuta(), vez: 0, atras: false }));
  useEffect(() => {
    const avanzar = () => setEstado((e) => ({ ruta: leerRuta(), vez: e.vez + 1, atras: false }));
    const volver = () => setEstado((e) => ({ ruta: leerRuta(), vez: e.vez + 1, atras: true }));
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
export function Enlace({ a, onClick, ...resto }) {
  return (
    <a
      href={href(a)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        ir(a);
      }}
      {...resto}
    />
  );
}
