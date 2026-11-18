import books from '../data/books.json';

// Acceso centralizado a los datos de libros.
// Si algún día los datos vienen de una API, solo cambia este archivo.
export function getBooks() {
  return books;
}

export function getBookBySlug(slug) {
  return books.find((book) => book.slug === slug) ?? null;
}

export function getFeaturedBooks() {
  return books.filter((book) => book.featured);
}

export function getSubgenres() {
  return [...new Set(books.map((book) => book.subgenre))];
}

// Ruta pública del archivo Markdown de un capítulo: public/books/<slug>/<file>
export function getChapterUrl(slug, file) {
  return `/books/${slug}/${file}`;
}
