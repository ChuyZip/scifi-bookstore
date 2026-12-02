import { useState } from 'react';
import './RecomendadorAleatorio.css';

/**
 * Isla de Astro (client:load): "Lectura aleatoria".
 *
 * El visitante elige cuántos minutos tiene y el botón escoge al azar una obra y
 * un fragmento que quepan en ese tiempo. Un fragmento es un capítulo de inicio
 * más los siguientes capítulos seguidos mientras sigan cabiendo en el tiempo.
 *
 * Los datos llegan desde index.astro, calculados en build time (sin textos
 * completos: solo un párrafo de muestra por capítulo). El azar se hace en el
 * navegador, así cada clic puede dar un resultado distinto.
 *
 * Props:
 *  - duraciones: [number]  minutos que se pueden elegir (p. ej. [10, 15, 20, 30])
 *  - duracionInicial: number
 *  - libros: [{ id, titulo, autor, genero, portada,
 *               capitulos: [{ numero, titulo, minutos, fragmento }] }]
 */

// Todas las combinaciones (obra, capítulo de inicio) cuyo primer capítulo cabe en `minutos`.
function candidatas(libros, minutos) {
  return libros.flatMap((libro) =>
    libro.capitulos
      .map((cap, inicio) => ({ libro, inicio }))
      .filter(({ libro: l, inicio }) => l.capitulos[inicio].minutos <= minutos)
  );
}

// Capítulos seguidos desde `inicio` que caben en `minutos`.
function armarLectura({ libro, inicio }, minutos) {
  const capitulos = [];
  let total = 0;
  for (let i = inicio; i < libro.capitulos.length; i += 1) {
    const cap = libro.capitulos[i];
    if (total + cap.minutos > minutos) break;
    capitulos.push(cap);
    total += cap.minutos;
  }
  return { libro, capitulos, total };
}

export default function RecomendadorAleatorio({ libros, duraciones, duracionInicial }) {
  const [minutos, setMinutos] = useState(duracionInicial);
  const [lectura, setLectura] = useState(null);
  const [sinResultados, setSinResultados] = useState(false);

  const generar = () => {
    const opciones = candidatas(libros, minutos);
    if (opciones.length === 0) {
      setLectura(null);
      setSinResultados(true);
      return;
    }
    setSinResultados(false);

    // Evita repetir exactamente la misma lectura dos veces seguidas si hay otra opción.
    const mismaQueAntes = (o) =>
      lectura && lectura.libro.id === o.libro.id && lectura.capitulos[0].numero === o.libro.capitulos[o.inicio].numero;
    const distintas = opciones.filter((o) => !mismaQueAntes(o));
    const reserva = distintas.length > 0 ? distintas : opciones;
    const elegida = reserva[Math.floor(Math.random() * reserva.length)];

    setLectura(armarLectura(elegida, minutos));
  };

  return (
    <div className="aleatoria">
      <div className="aleatoria-controles">
        <fieldset className="aleatoria-duracion">
          <legend>Tiempo disponible</legend>
          <div className="aleatoria-opciones">
            {duraciones.map((d) => (
              <label key={d} className={`aleatoria-opcion${d === minutos ? ' is-active' : ''}`}>
                <input
                  type="radio"
                  name="duracion-aleatoria"
                  value={d}
                  checked={d === minutos}
                  onChange={() => setMinutos(d)}
                />
                {d} min
              </label>
            ))}
          </div>
        </fieldset>

        <button type="button" className="btn btn-mint aleatoria-boton" onClick={generar}>
          {lectura ? 'Generar otra lectura' : 'Generar lectura aleatoria'}
        </button>
      </div>

      <div className="aleatoria-resultado" aria-live="polite">
        {sinResultados && (
          <p className="aleatoria-vacio">
            No hay lecturas de {minutos} minutos o menos. Prueba con un tiempo mayor.
          </p>
        )}

        {lectura && (
          <article className="aleatoria-card">
            <img
              src={lectura.libro.portada}
              alt=""
              width="120"
              height="168"
              className="aleatoria-portada"
            />
            <div className="aleatoria-info">
              <p className="aleatoria-kicker">
                Lectura de {lectura.total} min · {lectura.libro.genero}
              </p>
              <h3 className="aleatoria-titulo font-lectura">{lectura.libro.titulo}</h3>
              <p className="aleatoria-autor">por {lectura.libro.autor}</p>

              <p className="aleatoria-capitulos">
                {lectura.capitulos
                  .map((c) => (c.numero === 0 ? c.titulo : `Cap. ${c.numero}: ${c.titulo}`))
                  .join(' → ')}
              </p>

              <blockquote className="aleatoria-fragmento font-lectura">
                {lectura.capitulos[0].fragmento}
              </blockquote>

              <div className="aleatoria-acciones">
                <a href={`/libros/${lectura.libro.id}/`} className="btn btn-primary">
                  Ver ficha del libro
                </a>
                <a href={`/leer/${lectura.libro.id}/`} className="btn btn-secondary">
                  Leer ahora
                </a>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}