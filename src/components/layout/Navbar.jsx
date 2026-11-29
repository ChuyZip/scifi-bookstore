import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/biblioteca', label: 'Biblioteca' },
  { to: '/contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const closeMenu = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };

    window.addEventListener('resize', closeMenu);
    return () => window.removeEventListener('resize', closeMenu);
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full bg-surface-container/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.35)]">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-space-md px-margin-mobile lg:px-gutter">
        <Link
          to="/"
          className="font-title-lg text-title-lg tracking-tight text-on-surface transition-colors hover:text-secondary-fixed"
          aria-label="scifi-bookstore: volver al inicio"
        >
          scifi-bookstore
        </Link>

        <nav className="hidden items-center gap-space-sm md:flex" aria-label="Principal">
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

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant text-on-surface md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`${isMenuOpen ? 'flex' : 'hidden'} mx-auto flex-col gap-space-xs border-t border-outline-variant px-margin-mobile py-space-sm md:hidden`}
        aria-label="Principal móvil"
      >
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `rounded-lg px-space-md py-space-sm font-title-md text-title-md transition-colors ${
                isActive
                  ? 'bg-surface-container-high text-secondary-fixed'
                  : 'text-on-surface hover:bg-surface-container-high hover:text-secondary-fixed'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
