import PagePlaceholder from '../../components/ui/PagePlaceholder.jsx';
import collections from '../../data/collections.json';

export default function Collections() {
  return (
    <PagePlaceholder title="Colecciones" stories="US-10 Colecciones curadas por la comunidad">
      <ul className="flex flex-col gap-space-sm">
        {collections.map((collection) => (
          <li key={collection.id} className="text-on-surface">
            {collection.title} <span className="text-outline">· {collection.curator}</span>
          </li>
        ))}
      </ul>
    </PagePlaceholder>
  );
}
