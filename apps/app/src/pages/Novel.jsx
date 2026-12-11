import { useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { Invalid, NovelTemplate } from '@cbtpro/ui';
import { siteUrl } from '@cbtpro/data';
import { getNovel } from '@cbtpro/data/novels';
import { authStore } from '@/stores/authStore';
import { PublicPageHeader } from '@/components/layouts/PublicPageHeader';

/* /novel/:novel (for example /novel/the-lekki-headmaster), using the shared NovelTemplate.
   Loaded on demand because the notes are long. */
export default function Novel() {
  const token = authStore((state) => state.token);
  const { novel: slug } = useParams();
  const novel = getNovel(slug);

  if (!novel) return <Invalid />;

  const practiceCta = token
    ? { to: `/study/config?id=${novel.practiceId}`, label: 'Practise questions' }
    : { to: '/auth', label: 'Sign in to practise' };

  return (
    <>
      <Helmet>
        <title>{`${novel.metaTitle} | CBT Pro`}</title>
        <meta name="description" content={novel.metaDescription} />
      </Helmet>
      <PublicPageHeader />
      {/* key resets the open chapter when moving from one novel to another */}
      <NovelTemplate key={novel.slug} novel={novel} homeHref={token ? '/' : siteUrl('/')} practiceCta={practiceCta} />
    </>
  );
}
