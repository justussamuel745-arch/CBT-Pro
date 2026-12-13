import { Helmet } from 'react-helmet-async'
import { SITE_URL } from '@cbtpro/data'
import { getSyllabusSubjects, syllabusListMeta } from '@cbtpro/data/syllabus'
import { SyllabusList } from '@cbtpro/ui'
import { PublicNav } from '@/components/layouts/PublicNav'
import { Footer } from '@/components/layouts/Footer'

/* /syllabus: the list of subjects, using the shared SyllabusList (the app has the same page, but is not indexed). */
export default function Syllabus() {
  return (
    <>
      <Helmet>
        <title>{`${syllabusListMeta.title} | CBT Pro`}</title>
        <meta name="description" content={syllabusListMeta.description} />
        <link rel="canonical" href={`${SITE_URL}/syllabus`} />
        <meta property="og:url" content={`${SITE_URL}/syllabus`} />
        <meta property="og:title" content={`${syllabusListMeta.title} | CBT Pro`} />
        <meta
          property="og:description"
          content={syllabusListMeta.description}
        />
      </Helmet>
      <PublicNav />
      <SyllabusList items={getSyllabusSubjects()} />
      <Footer />
    </>
  )
}
