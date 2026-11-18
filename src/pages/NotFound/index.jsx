import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1280px] px-margin-mobile py-space-xl lg:px-gutter">
      <span className="font-label-md text-label-md uppercase text-secondary-fixed">Error 404</span>
      <h1 className="mt-space-sm font-headline-md text-headline-md text-on-surface">Señal perdida</h1>
      <p className="mt-space-sm text-on-surface-variant">La página que buscas no existe en este sector del archivo.</p>
      <Link to="/" className="mt-space-lg inline-block text-secondary-fixed hover:underline">
        Volver al inicio
      </Link>
    </section>
  );
}
