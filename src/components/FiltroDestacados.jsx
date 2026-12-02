import { useEffect, useRef, useState } from 'react';
import './FiltroDestacados.css';

/**
 * Isla de Astro (client:load): pestañas de categoría + filtro de la lista de destacados.
 *
 * Las pestañas llegan como props calculadas en build time desde index.astro
 * (Astro también las pinta como HTML estático al compilar, antes de hidratar).
 * Las tarjetas son las BookCard.astro de siempre, pasadas como `children`;
 * cada una va envuelta en un elemento con data-categoria="<generoSlug>".
 * Aquí solo se muestran u ocultan según la pestaña activa.
 *
 * Props:
 *  - categorias: [{ slug, nombre, total }]  (la de slug "todos" incluida)
 *  - children: la lista de tarjetas
 */
export default function FiltroDestacados({ categorias, children }) {
  const [activa, setActiva] = useState('todos');
  const listaRef = useRef(null);
  const [visibles, setVisibles] = useState(null);

  // Muestra solo las tarjetas de la categoría activa.
  useEffect(() => {
    const items = listaRef.current?.querySelectorAll('[data-categoria]') ?? [];
    let cuenta = 0;
    items.forEach((el) => {
      const coincide = activa === 'todos' || el.dataset.categoria === activa;
      el.hidden = !coincide;
      if (coincide) cuenta += 1;
    });
    setVisibles(cuenta);
  }, [activa]);

  const actual = categorias.find((c) => c.slug === activa);

  return (
    <div className="destacados">
      <div className="destacados-tabs" role="group" aria-label="Filtrar destacados por categoría">
        {categorias.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            className={`destacados-tab${cat.slug === activa ? ' is-active' : ''}`}
            aria-pressed={cat.slug === activa}
            onClick={() => setActiva(cat.slug)}
          >
            {cat.nombre} <span className="destacados-count">({cat.total})</span>
          </button>
        ))}
      </div>

      {/* Anuncia el resultado a lectores de pantalla al cambiar de categoría */}
      <p className="destacados-sr" aria-live="polite">
        {visibles !== null && actual
          ? `Mostrando ${visibles} ${visibles === 1 ? 'libro' : 'libros'} de ${actual.nombre}`
          : ''}
      </p>

      <div ref={listaRef}>{children}</div>
    </div>
  );
}