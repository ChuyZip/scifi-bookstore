import { Link } from 'react-router-dom';
import PagePlaceholder from '../../components/ui/PagePlaceholder.jsx';
import { getFeaturedBooks } from '../../lib/books.js';

export default function Home() {
  const featured = getFeaturedBooks();

  return (
    <PagePlaceholder title="Inicio" stories="US-02 Hero y libros destacados · US-03 Manifiesto y Modo Cosmos">
      <ul className="grid gap-space-md sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((book) => (
          <li key={book.slug}>
            <Link
              to={`/libro/${book.slug}`}
              className="block rounded-lg border border-outline-variant bg-surface-container p-space-md transition-colors hover:border-secondary-fixed"
            >
              <span className="font-label-sm text-label-sm uppercase text-secondary-fixed">{book.subgenre}</span>
              <span className="mt-space-xs block font-title-md text-title-md text-on-surface">{book.title}</span>
              <span className="font-body-sm text-body-sm text-outline">{book.author}</span>
            </Link>
          </li>
        ))}
      </ul>
    </PagePlaceholder>
  );
}
