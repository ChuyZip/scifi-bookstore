import { Link } from 'react-router-dom';
import PagePlaceholder from '../../components/ui/PagePlaceholder.jsx';
import { getBooks } from '../../lib/books.js';

export default function Library() {
  const books = getBooks();

  return (
    <PagePlaceholder title="Biblioteca" stories="US-04 Catálogo con búsqueda, ordenamiento y filtros">
      <p className="mb-space-md font-body-sm text-body-sm text-outline">Mostrando {books.length} obras</p>
      <ul className="flex flex-col gap-space-sm">
        {books.map((book) => (
          <li key={book.slug}>
            <Link to={`/libro/${book.slug}`} className="text-on-surface hover:text-secondary-fixed">
              {book.title} <span className="text-outline">· {book.author} · {book.subgenre}</span>
            </Link>
          </li>
        ))}
      </ul>
    </PagePlaceholder>
  );
}
