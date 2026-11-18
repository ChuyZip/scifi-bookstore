import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PagePlaceholder from '../../components/ui/PagePlaceholder.jsx';
import NotFound from '../NotFound/index.jsx';
import { getBookBySlug, getChapterUrl } from '../../lib/books.js';

export default function Reader() {
  const { slug, cap } = useParams();
  const book = getBookBySlug(slug);
  const chapter = book?.chapters.find((c) => String(c.number) === cap);
  const [text, setText] = useState('');

  // Carga el Markdown del capítulo desde /public. US-07 lo convierte en el lector real.
  useEffect(() => {
    if (!chapter) return;
    let cancelled = false;
    fetch(getChapterUrl(slug, chapter.file))
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error(res.statusText))))
      .then((md) => !cancelled && setText(md))
      .catch(() => !cancelled && setText('No se pudo cargar el capítulo.'));
    return () => {
      cancelled = true;
    };
  }, [slug, chapter]);

  if (!book || !chapter) return <NotFound />;

  return (
    <PagePlaceholder title={`${book.title} · ${chapter.title}`} stories="US-07 Lector web · US-08 Panel de ajustes">
      <pre className="max-w-[75ch] whitespace-pre-wrap font-body-lg text-body-lg text-on-surface">{text || 'Cargando…'}</pre>
    </PagePlaceholder>
  );
}
