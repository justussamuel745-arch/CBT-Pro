import { Link, useParams } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { Invalid, SmartLink, SyllabusTemplate, SyllabusNotice } from '@cbtpro/ui'
import { SITE_URL, appUrl, APP_URL } from '@cbtpro/data'
import { resolveSyllabus, syllabusMeta } from '@cbtpro/data/syllabus'
import { PublicNav } from '@/components/layouts/PublicNav'
import { Footer } from '@/components/layouts/Footer'

/* /syllabus/:subject
   1. A subject with syllabus data gets the full syllabus page (the shared SyllabusTemplate). This is the page Google indexes.
   2. A subject that only has the official PDF, or none yet, gets a short notice that is kept out of search results. */
export default function SyllabusSubject() {
  const { subject: slug } = useParams()
  const page = resolveSyllabus(slug)

  if (page.kind === 'missing') return <Invalid />

  if (page.kind === 'full') {
    const meta = syllabusMeta(page.syllabus)
    return (
      <>
        <Helmet>
          <title>{`${meta.title} | CBT Pro`}</title>
          <meta name="description" content={meta.description} />
          <link rel="canonical" href={`${SITE_URL}/syllabus/${slug}`} />
          <meta property="og:url" content={`${SITE_URL}/syllabus/${slug}`} />
        <meta property="og:title" content={`${meta.title} | CBT Pro`} />
        <meta
          property="og:description"
          content={meta.description}
        />
        </Helmet>
        <PublicNav />
        <SyllabusTemplate
          syllabus={page.syllabus}
          practiceHref={`/jamb-past-questions/${slug}`}
          pdfHref={`${APP_URL}/syllabus/${slug}?kind=pdf`}
        />
        <Footer />
      </>
    )
  }

  const isPdf = page.kind === 'pdf'

  return (
    <>
      <Helmet>
        <title>{`${page.name} Syllabus | CBT Pro`}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <PublicNav />
      <SyllabusNotice
        title={isPdf ? `${page.name} syllabus` : `${page.name} syllabus is coming soon`}
        text={isPdf
          ? `The official JAMB ${page.name} syllabus is available as a PDF. Open it, or practise ${page.name} past questions.`
          : `We are still adding the ${page.name} syllabus. In the meantime, you can practise ${page.name} past questions.`}
      >
        {isPdf && (
          <a href={appUrl(page.pdfPath)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Open the PDF
          </a>
        )}
        <SmartLink to={`/jamb-past-questions/${slug}`} className={isPdf ? 'btn btn-outline' : 'btn btn-primary'}>
          Practise {page.name}
        </SmartLink>
        <Link to="/syllabus" className="btn btn-outline">All syllabuses</Link>
      </SyllabusNotice>
      <Footer />
    </>
  )
}
