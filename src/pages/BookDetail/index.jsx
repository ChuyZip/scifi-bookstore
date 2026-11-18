import { Link, useParams } from 'react-router-dom';
import PagePlaceholder from '../../components/ui/PagePlaceholder.jsx';
import NotFound from '../NotFound/index.jsx';
import { getBookBySlug } from '../../lib/books.js';

export default function BookDetail() {
  const { slug } = useParams();
  const book = getBookBySlug(slug);

  if (!book) return <NotFound />;

  return (
    <PagePlaceholder title={book.title} stories="US-05 Detalle del libro · US-06 Preview de capítulos">
      <p className="max-w-2xl text-on-surface-variant">{book.synopsis}</p>
      {book.chapters.length > 0 ? (
        <ul className="mt-space-md flex flex-col gap-space-xs">
          {book.chapters.map((chapter) => (
            <li key={chapter.number}>
              <Link
                to={`/leer/${book.slug}/${chapter.number}`}
                className="text-secondary-fixed hover:underline"
              >
                Capítulo {chapter.number}: {chapter.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-space-md font-body-sm text-body-sm text-outline">Este libro aún no tiene capítulos cargados.</p>
      )}
    </PagePlaceholder>
  );
}
