import type { Libro } from '../components/BookCard.astro';

/** Genera el libro completo en Markdown a partir de los metadatos de libros.json. */
export function libroAMarkdown(libro: Libro): string {
  const cabecera = [
    `# ${libro.titulo}`,
    '',
    `*${libro.subtitulo}*`,
    '',
    `**Autor:** ${libro.autor}  `,
    `**Publicación:** ${libro.anio}  `,
    `**Idioma:** ${libro.idioma}  `,
    `**Licencia:** ${libro.licencia}  `,
    `**Código de archivo:** ${libro.codigoArchivo}`,
    '',
    '## Sinopsis',
    '',
    libro.sinopsis,
  ];

  const capitulos = libro.capitulos.flatMap((cap) => [
    '',
    '---',
    '',
    `## ${cap.titulo}`,
    '',
    `> ${cap.bitacora}`,
    '',
    ...cap.parrafos.flatMap((p) => [p, '']),
  ]);

  return [...cabecera, ...capitulos].join('\n').trimEnd() + '\n';
}

/** "Abierto" cuando la licencia es libre (CC0 o Creative Commons). */
export function esLicenciaAbierta(licencia: string): boolean {
  return /cc0|cc by|creative commons|dominio/i.test(licencia);
}
