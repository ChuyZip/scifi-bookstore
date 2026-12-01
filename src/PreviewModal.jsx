import { useEffect, useId, useRef, useState } from 'react';
import './PreviewModal.css';

/**
 * Isla de Astro: botón "Preview" + ventana flotante con el capítulo de muestra.
 *
 * Usa el elemento nativo <dialog> con showModal(), que ya aporta:
 *  - capa superpuesta (top layer) por encima de cualquier tarjeta o transform,
 *  - atrapa el foco dentro de la ventana y bloquea la interacción con el fondo,
 *  - cierre con Escape (evento "cancel") y devolución del foco al botón al cerrar.
 *
 * Props (vienen de BookCard.astro, sacadas de src/data/libros.json):
 *  - libroId, titulo, autor, portada
 *  - capitulo: { numero, titulo, tiempo, bitacora, parrafos[] }
 */
export default function PreviewModal({ libroId, titulo, autor, portada, capitulo }) {
  const [abierto, setAbierto] = useState(false);
  const dialogRef = useRef(null);
  const pulsoEnFondo = useRef(false);
  const tituloId = useId();

  // Sincroniza el estado de React con el <dialog> nativo.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (abierto && !dialog.open) dialog.showModal();
    if (!abierto && dialog.open) dialog.close();
  }, [abierto]);

  // Evita que la página de fondo se desplace mientras la ventana está abierta.
  useEffect(() => {
    if (!abierto) return;
    const previo = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previo;
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  // Clic fuera: el clic llega al propio <dialog> solo cuando se pulsa el fondo (::backdrop).
  // Se exige que el botón se haya pulsado Y soltado en el fondo, para que arrastrar
  // para seleccionar texto y soltar fuera no cierre la ventana por accidente.
  const alPulsar = (e) => {
    pulsoEnFondo.current = e.target === dialogRef.current;
  };
  const alHacerClic = (e) => {
    if (e.target === dialogRef.current && pulsoEnFondo.current) cerrar();
    pulsoEnFondo.current = false;
  };

  if (!capitulo) return null;

  return (
    <>
      <button
        type="button"
        className="btn btn-secondary preview-trigger"
        aria-haspopup="dialog"
        onClick={() => setAbierto(true)}
      >
        Preview
      </button>

      <dialog
        ref={dialogRef}
        className="preview-dialog"
        aria-labelledby={tituloId}
        onMouseDown={alPulsar}
        onClick={alHacerClic}
        // Escape: el navegador lanza "close" y aquí se sincroniza el estado.
        onClose={cerrar}
      >
        {abierto && (
          <div className="preview-panel">
            <header className="preview-header">
              <img
                src={portada}
                alt=""
                width="56"
                height="78"
                className="preview-cover"
              />
              <div className="preview-heading">
                <span className="preview-kicker">Muestra gratuita</span>
                <h2 id={tituloId} className="preview-title font-lectura">
                  {titulo}
                </h2>
                <p className="preview-author">por {autor}</p>
              </div>
              <button
                type="button"
                className="preview-close"
                aria-label="Cerrar previsualización"
                onClick={cerrar}
              >
                <span aria-hidden="true">×</span>
              </button>
            </header>

            <div className="preview-body">
              <p className="preview-chapter-meta">
                Capítulo {capitulo.numero} · {capitulo.tiempo}
              </p>
              <h3 className="preview-chapter-title font-lectura">{capitulo.titulo}</h3>
              {capitulo.bitacora && <p className="preview-log">{capitulo.bitacora}</p>}

              <div className="preview-text font-lectura">
                {capitulo.parrafos.map((parrafo, i) => (
                  <p key={i}>{parrafo}</p>
                ))}
              </div>
            </div>

            <footer className="preview-footer">
              <button type="button" className="btn btn-secondary" onClick={cerrar}>
                Cerrar
              </button>
              <a href={`/leer/${libroId}/`} className="btn btn-mint">
                Leer completo
              </a>
            </footer>
          </div>
        )}
      </dialog>
    </>
  );
}