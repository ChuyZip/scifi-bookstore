import { useEffect, useMemo, useState } from 'react';
import './FiltrosBiblioteca.css';

/**
 * Isla de Astro (client:load): panel lateral de filtros combinables de la biblioteca.
 *
 * Los grupos, las opciones y los datos de cada libro se calculan en build time
 * en catalogo.astro y llegan como props. La isla solo guarda qué opciones están
 * marcadas y, con eso, oculta las tarjetas que no cumplen (las tarjetas siguen
 * siendo las BookCard.astro de siempre, identificadas por data-id).
 *
 * Regla de combinación:
 *  - dentro de un grupo: basta cumplir UNA opción marcada (O)
 *  - entre grupos: hay que cumplir TODOS los grupos con algo marcado (Y)
 *
 * Los contadores son dinámicos: cada opción muestra cuántos libros quedarían
 * si la marcaras, teniendo en cuenta lo marcado en los demás grupos.
 *
 * Props:
 *  - grupos: [{ clave, titulo, opciones: [string] }]
 *  - libros: [{ id, <clave de cada grupo>: string }]
 */
export default function FiltrosBiblioteca({ grupos, libros }) {
  // { [clave]: string[] } con las opciones marcadas de cada grupo
  const [seleccion, setSeleccion] = useState(() =>
    Object.fromEntries(grupos.map((g) => [g.clave, []]))
  );
  const [abierto, setAbierto] = useState(false); // panel plegable en móvil

  const cumple = (libro, sel, ignorar) =>
    grupos.every(
      (g) =>
        g.clave === ignorar ||
        sel[g.clave].length === 0 ||
        sel[g.clave].includes(libro[g.clave])
    );

  const idsVisibles = useMemo(
    () => new Set(libros.filter((l) => cumple(l, seleccion)).map((l) => l.id)),
    [libros, seleccion]
  );

  const contador = (g, opcion) =>
    libros.filter((l) => cumple(l, seleccion, g.clave) && l[g.clave] === opcion).length;

  // Oculta/muestra las tarjetas y avisa al catálogo para que recalcule el contador de resultados.
  useEffect(() => {
    document.querySelectorAll('.book-card[data-id]').forEach((tarjeta) => {
      if (idsVisibles.has(tarjeta.dataset.id)) delete tarjeta.dataset.panelOculto;
      else tarjeta.dataset.panelOculto = 'true';
    });
    document.dispatchEvent(new CustomEvent('filtros:cambio'));
  }, [idsVisibles]);

  const alternar = (clave, opcion) =>
    setSeleccion((previa) => {
      const actuales = previa[clave];
      return {
        ...previa,
        [clave]: actuales.includes(opcion)
          ? actuales.filter((o) => o !== opcion)
          : [...actuales, opcion],
      };
    });

  const activos = grupos.flatMap((g) =>
    seleccion[g.clave].map((opcion) => ({ clave: g.clave, grupo: g.titulo, opcion }))
  );

  const limpiar = () =>
    setSeleccion(Object.fromEntries(grupos.map((g) => [g.clave, []])));

  return (
    <aside className="filtros" aria-label="Filtros de la biblioteca">
      <button
        type="button"
        className="filtros-toggle"
        aria-expanded={abierto}
        aria-controls="filtros-panel"
        onClick={() => setAbierto((v) => !v)}
      >
        Filtros{activos.length > 0 ? ` (${activos.length})` : ''}
      </button>

      <div id="filtros-panel" className={`filtros-panel${abierto ? ' is-open' : ''}`}>
        <div className="filtros-head">
          <h2 className="filtros-title">Filtros</h2>
          <button
            type="button"
            className="filtros-limpiar"
            onClick={limpiar}
            disabled={activos.length === 0}
          >
            Limpiar filtros
          </button>
        </div>

        {activos.length > 0 && (
          <ul className="filtros-activos" aria-label="Filtros activos">
            {activos.map((f) => (
              <li key={`${f.clave}:${f.opcion}`}>
                <button
                  type="button"
                  className="filtros-etiqueta"
                  aria-label={`Quitar filtro ${f.grupo}: ${f.opcion}`}
                  onClick={() => alternar(f.clave, f.opcion)}
                >
                  {f.opcion} <span aria-hidden="true">×</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {grupos.map((g) => (
          <fieldset key={g.clave} className="filtros-grupo">
            <legend>{g.titulo}</legend>
            {g.opciones.map((opcion) => {
              const marcada = seleccion[g.clave].includes(opcion);
              const n = contador(g, opcion);
              return (
                <label
                  key={opcion}
                  className={`filtros-opcion${n === 0 && !marcada ? ' is-vacia' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={marcada}
                    onChange={() => alternar(g.clave, opcion)}
                  />
                  <span className="filtros-opcion-texto">{opcion}</span>
                  <span className="filtros-count">{n}</span>
                </label>
              );
            })}
          </fieldset>
        ))}
      </div>
    </aside>
  );
}