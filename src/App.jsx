import { useCallback, useEffect, useState } from 'react';
import { MENU } from './data';
import Cabecera from './components/Cabecera';
import Portada from './components/Portada';
import Biografia from './components/Biografia';
import Estrenos from './components/Estrenos';
import Discos from './components/Discos';
import Videos from './components/Videos';
import Clases from './components/Clases';
import Marcas from './components/Marcas';
import Canas from './components/Canas';
import Contacto from './components/Contacto';
import Pie from './components/Pie';

// Marca en el menú la sección que está en el medio de la pantalla.
function useSeccionActual() {
  const [actual, setActual] = useState(null);
  useEffect(() => {
    const ids = ['inicio', ...MENU.flatMap((m) => m.secciones)];
    const delMenu = (id) => MENU.find((m) => m.secciones.includes(id))?.id ?? null;
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => e.isIntersecting && setActual(delMenu(e.target.id)));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    });
    return () => observador.disconnect();
  }, []);
  return actual;
}

export default function App() {
  const actual = useSeccionActual();
  const [pedido, setPedido] = useState(null);

  // Los botones de clases y cañas llevan al formulario con el motivo ya elegido.
  const pedir = useCallback((motivo, mensaje) => {
    setPedido({ motivo, mensaje, vez: Date.now() });
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <>
      <a className="saltar" href="#biografia">
        Ir al contenido
      </a>
      <Cabecera actual={actual} />
      <main>
        <Portada />
        <Biografia />
        <Estrenos />
        <Discos />
        <Videos />
        <Clases onPedir={pedir} />
        <Marcas />
        <Canas onPedir={pedir} />
        <Contacto pedido={pedido} />
      </main>
      <Pie />
    </>
  );
}
