// Versión mínima. US-01 agrega enlaces secundarios y redes según el prototipo.
export default function Footer() {
  return (
    <footer className="border-t border-outline-variant/40 bg-surface-container-lowest">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-space-xs px-margin-mobile py-space-lg lg:px-gutter">
        <span className="font-title-md text-title-md text-on-surface">scifi-bookstore</span>
        <span className="font-body-sm text-body-sm text-outline">
          © {new Date().getFullYear()} scifi-bookstore · Acceso 100% libre
        </span>
      </div>
    </footer>
  );
}
