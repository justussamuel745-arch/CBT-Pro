import { useParams } from 'react-router';
import { Invalid } from '@cbtpro/ui';
import { NovelTemplate } from '@/components/novel/NovelTemplate';
import { getNovel } from '@lib/data/novels';

/* /novel/:novel (for example /novel/the-lekki-headmaster). Loaded on demand because the notes are long. */
export default function Novel() {
  const { novel: slug } = useParams();
  const novel = getNovel(slug);

  if (!novel) return <Invalid />;
  // key resets the open chapter when moving from one novel to another
  return <NovelTemplate key={novel.slug} novel={novel} />;
}
