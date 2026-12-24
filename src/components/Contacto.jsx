import { useEffect, useRef, useState } from 'react';
import { desplazamiento } from '../aparecer';
import { CORREO, MOTIVOS, REDES } from '../data';
import { Externo } from '../rutas';

const ERRORES = {
  motivo: 'Elegí el motivo de la consulta.',
  nombre: 'Escribí tu nombre.',
  correo: 'Escribí un correo con @, como nombre@ejemplo.com.',
  mensaje: 'Escribí tu consulta.',
};

export default function Contacto({ pedido }) {
  const [valores, setValores] = useState({ motivo: '', nombre: '', correo: '', mensaje: '' });
  const [errores, setErrores] = useState({});
  const [abierto, setAbierto] = useState(false);
  const refs = { motivo: useRef(null), nombre: useRef(null), correo: useRef(null), mensaje: useRef(null) };

  // Cuando otra sección pide una clase o una consulta de cañas, el formulario llega preparado.
  useEffect(() => {
    if (!pedido) return;
    setValores((v) => ({ ...v, motivo: pedido.motivo, mensaje: pedido.mensaje || v.mensaje }));
    setErrores({});
    setAbierto(false);
    refs.nombre.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pedido]);

  const cambiar = (campo) => (e) => {
    setValores((v) => ({ ...v, [campo]: e.target.value }));
    if (errores[campo]) setErrores((er) => ({ ...er, [campo]: undefined }));
  };

  const enviar = (e) => {
    e.preventDefault();
    const nuevos = {};
    if (!valores.motivo) nuevos.motivo = ERRORES.motivo;
    if (!valores.nombre.trim()) nuevos.nombre = ERRORES.nombre;
    if (!/^\S+@\S+\.\S+$/.test(valores.correo.trim())) nuevos.correo = ERRORES.correo;
    if (!valores.mensaje.trim()) nuevos.mensaje = ERRORES.mensaje;
    setErrores(nuevos);
    const primero = Object.keys(nuevos)[0];
    if (primero) {
      // el campo entero a la vista, con su etiqueta: si no, en el celular quedaba detrás de la cabecera
      const campo = refs[primero].current;
      campo.focus({ preventScroll: true });
      campo.closest('.campo').scrollIntoView({ behavior: desplazamiento(), block: 'nearest' });
      return;
    }
    const motivo = MOTIVOS.find((m) => m.id === valores.motivo).nombre;
    const asunto = encodeURIComponent(`Consulta: ${motivo}`);
    const cuerpo = encodeURIComponent(`${valores.mensaje.trim()}\n\n${valores.nombre.trim()} (${valores.correo.trim()})`);
    // PROVISORIO: abre el correo de la persona con la consulta lista, hasta tener un servicio de formularios.
    window.location.href = `mailto:${CORREO}?subject=${asunto}&body=${cuerpo}`;
    setAbierto(true);
  };

  const ayuda = (campo) => (errores[campo] ? `${campo}-error` : undefined);

  return (
    <section id="contacto" className="seccion seccion--gris" aria-labelledby="contacto-t">
      <div className="contenedor contacto">
        <div className="contacto__texto">
          <h2 id="contacto-t" className="titulo" tabIndex={-1}>
            Contacto
          </h2>
          <p className="intro">
            Para programar un concierto, pedir una clase o consultar por cañas D’Addario, escribile a Amalia y te responde
            por correo.
          </p>
          <ul className="enlaces contacto__redes">
            {REDES.map((r) => (
              <li key={r.nombre}>
                <Externo className="enlace enlace--solo" href={r.url}>
                  {r.nombre}
                </Externo>
              </li>
            ))}
          </ul>
        </div>

        <form className="formulario" noValidate onSubmit={enviar}>
          <fieldset className="campo campo--motivo" aria-describedby={ayuda('motivo')}>
            <legend className="campo__etiqueta">Motivo</legend>
            <div className="motivos">
              {MOTIVOS.map((m, i) => (
                <label key={m.id} className="motivo">
                  <input
                    ref={i === 0 ? refs.motivo : undefined}
                    type="radio"
                    name="motivo"
                    value={m.id}
                    checked={valores.motivo === m.id}
                    onChange={cambiar('motivo')}
                  />
                  <span>{m.nombre}</span>
                </label>
              ))}
            </div>
            {errores.motivo && (
              <p id="motivo-error" className="campo__error">
                {errores.motivo}
              </p>
            )}
          </fieldset>

          {[
            { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', auto: 'name' },
            { id: 'correo', etiqueta: 'Correo', tipo: 'email', auto: 'email' },
          ].map((c) => (
            <div key={c.id} className="campo campo--mitad">
              <label className="campo__etiqueta" htmlFor={`f-${c.id}`}>
                {c.etiqueta}
              </label>
              <input
                ref={refs[c.id]}
                id={`f-${c.id}`}
                name={c.id}
                type={c.tipo}
                autoComplete={c.auto}
                value={valores[c.id]}
                onChange={cambiar(c.id)}
                aria-invalid={errores[c.id] ? true : undefined}
                aria-describedby={ayuda(c.id)}
              />
              {errores[c.id] && (
                <p id={`${c.id}-error`} className="campo__error">
                  {errores[c.id]}
                </p>
              )}
            </div>
          ))}

          <div className="campo">
            <label className="campo__etiqueta" htmlFor="f-mensaje">
              Mensaje
            </label>
            <textarea
              ref={refs.mensaje}
              id="f-mensaje"
              name="mensaje"
              rows={5}
              value={valores.mensaje}
              onChange={cambiar('mensaje')}
              aria-invalid={errores.mensaje ? true : undefined}
              aria-describedby={ayuda('mensaje')}
            />
            {errores.mensaje && (
              <p id="mensaje-error" className="campo__error">
                {errores.mensaje}
              </p>
            )}
          </div>

          <button type="submit" className="boton">
            Escribir a Amalia
          </button>
          <p className="formulario__estado" role="status">
            {abierto && (
              <>
                Se abrió tu programa de correo con la consulta lista para enviar. Si no se abrió, escribile a{' '}
                <a className="enlace" href={`mailto:${CORREO}`}>
                  {CORREO}
                </a>
                .
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
