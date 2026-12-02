import type { APIRoute, GetStaticPaths } from 'astro';
import type { Libro } from '../../components/BookCard.astro';
import librosData from '../../data/libros.json';
import { libroAMarkdown } from '../../lib/libroMarkdown';

// Genera /libros/<slug>.md en build time para la descarga en Markdown.
export const getStaticPaths: GetStaticPaths = () =>
  (librosData as Libro[]).map((libro) => ({
    params: { slug: libro.id },
    props: { libro },
  }));

export const GET: APIRoute = ({ props }) => {
  const { libro } = props as { libro: Libro };
  return new Response(libroAMarkdown(libro), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
