// Marcador temporal para las páginas que aún no se construyen.
// Se elimina cuando todas las páginas estén implementadas.
export default function PagePlaceholder({ title, stories, children }) {
  return (
    <section className="mx-auto max-w-[1280px] px-margin-mobile py-space-xl lg:px-gutter">
      <span className="font-label-md text-label-md uppercase text-secondary-fixed">En construcción</span>
      <h1 className="mt-space-sm font-headline-md text-headline-md text-on-surface">{title}</h1>
      {stories && (
        <p className="mt-space-sm font-body-md text-body-md text-on-surface-variant">
          Historias pendientes: {stories}
        </p>
      )}
      {children && <div className="mt-space-lg">{children}</div>}
    </section>
  );
}
