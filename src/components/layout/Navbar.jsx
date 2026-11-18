import { Link, NavLink } from 'react-router-dom';

// Versión mínima para poder navegar entre rutas.
// US-01 la completa: menú hamburguesa (< 768px), botón "Iniciar sesión" y estilos finales del prototipo.
const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/biblioteca', label: 'Biblioteca' },
  { to: '/colecciones', label: 'Colecciones' },
  { to: '/contacto', label: 'Contacto' },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full bg-surface-container/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.35)]">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-space-md px-margin-mobile lg:px-gutter">
        <Link
          to="/"
          className="font-title-lg text-title-lg tracking-tight text-on-surface transition-colors hover:text-secondary-fixed"
        >
          scifi-bookstore
        </Link>

        <nav className="flex items-center gap-space-sm" aria-label="Principal">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `rounded-lg px-space-sm py-space-xs font-title-md text-title-md transition-colors ${
                  isActive
                    ? 'bg-surface-container-high text-secondary-fixed'
                    : 'text-on-surface hover:text-secondary-fixed'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/bitacora"
          aria-label="Mi bitácora"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-primary"
        >
          <span className="material-symbols-outlined text-[18px] text-on-primary">person</span>
        </NavLink>
      </div>
    </header>
  );
}
