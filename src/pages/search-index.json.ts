import type { APIRoute } from 'astro';
import libros from '../data/libros.json';

export const GET: APIRoute = async () => {
  const indice = libros.map((libro: any) => ({
    slug: libro.slug || libro.id || '',
    titulo: libro.titulo || libro.title || '',
    autor: libro.autor || libro.author || '',
    palabrasClave: libro.palabrasClave || libro.keywords || libro.tags || [],
    url: `/libros/${libro.slug || libro.id}`
  }));

  return new Response(JSON.stringify(indice), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};
