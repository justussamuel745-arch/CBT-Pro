import { useParams } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { Invalid, NovelTemplate } from '@cbtpro/ui'
import { SITE_URL, appUrl } from '@cbtpro/data'
import { getNovel } from '@cbtpro/data/novels'
import { PublicNav } from '@/components/layouts/PublicNav'
import { Footer } from '@/components/layouts/Footer'

/* /novel/:novel (for example /novel/the-lekki-headmaster), using the shared NovelTemplate.
   This is the page Google indexes. Loaded on demand because the notes are long. */
export default function Novel() {
  const { novel: slug } = useParams()
  const novel = getNovel(slug)

  if (!novel) return <Invalid />

  return (
    <>
      <Helmet>
        <title>{`${novel.metaTitle} | CBT Pro`}</title>
        <meta name="description" content={novel.metaDescription} />
        <link rel="canonical" href={`${SITE_URL}/novel/${novel.slug}`} />
        <meta property="og:url" content={`${SITE_URL}/novel/${novel.slug}`} />
        <meta property="og:title" content={`${novel.metaTitle} | CBT Pro`} />
        <meta
          property="og:description"
          content={novel.metaDescription}
        />
        
      </Helmet>
      <PublicNav />
      {/* key resets the open chapter when moving from one novel to another */}
      <NovelTemplate
        key={novel.slug}
        novel={novel}
        practiceCta={{ to: appUrl('/auth'), label: 'Sign in to practise' }}
      />
      <Footer />
    </>
  )
}
