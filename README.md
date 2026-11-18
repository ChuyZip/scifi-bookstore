# scifi-bookstore

Biblioteca digital libre de ciencia ficción: los libros no se venden, se leen directamente en el navegador o se prueban con un preview de capítulos. Sin registro y sin backend.

## Stack

- [React](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com) con los tokens del design system **Starlight Archive**: están en `tailwind.config.js`, copiados del prototipo de Stitch, y se cargan desde `src/index.css` con `@config`
- [React Router](https://reactrouter.com) para las páginas
- Datos en `src/data/*.json`, capítulos en Markdown en `public/books/`, y progreso/preferencias en `localStorage`

## Cómo correrlo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run build    # build de producción en dist/
npm run lint     # revisa el código con ESLint
```

## Estructura

```
src/
  components/
    layout/      Layout, Navbar, Footer
    ui/          componentes reutilizables (Button, Chip, BookCard…)
  pages/         una carpeta por página
    Home/  Library/  BookDetail/  Reader/  Profile/  Collections/  Contact/  NotFound/
  hooks/         useLocalStorage…
  lib/           books.js (acceso a los datos de libros)
  data/          books.json, collections.json
public/
  books/<slug>/  capítulos en Markdown (00.md, 01.md…)
```

## Rutas

| Ruta | Página | Historias |
|---|---|---|
| `/` | Inicio | US-01, US-02, US-03 |
| `/biblioteca` | Catálogo con filtros | US-04 |
| `/libro/:slug` | Detalle y preview de capítulos | US-05, US-06 |
| `/leer/:slug/:cap` | Lector | US-07, US-08 |
| `/bitacora` | Perfil de lector | US-09 |
| `/colecciones` | Colecciones curadas | US-10 |
| `/contacto` | Contacto y FAQ | US-11, US-12 |

## Agregar un libro

1. Agrega el libro a `src/data/books.json` con un `slug` único.
2. Crea la carpeta `public/books/<slug>/` con un `.md` por capítulo.
3. Lista los capítulos en el campo `chapters` del libro (`number`, `title`, `minutes`, `file`, `preview`).

## Flujo de trabajo

- Una rama por historia de usuario: `feature/us-04-catalogo-filtros`.
- Commits que mencionen la historia: `feat(US-04): filtros por subgénero`.
- Pull Request hacia `main`; antes de hacer merge, revisar la Definition of Done:
  - El código pasa `npm run lint` sin advertencias.
  - La pantalla coincide con el prototipo y usa los tokens de Tailwind del proyecto.
  - Es responsiva (móvil, tablet y desktop), con contraste AA y navegable con teclado.
  - Los componentes son reutilizables y viven en `src/components/` o en su página.

Para construir cada pantalla, toma el `code.html` correspondiente del prototipo, pásalo a JSX (`class` → `className`) y divídelo en componentes. Las clases de Tailwind del prototipo funcionan tal cual.
