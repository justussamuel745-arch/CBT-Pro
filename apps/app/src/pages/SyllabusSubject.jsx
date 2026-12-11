import { Link, useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { SmartLink, Invalid, SyllabusTemplate, SyllabusNotice } from '@cbtpro/ui';
import { siteUrl } from '@cbtpro/data';
import { resolveSyllabus, syllabusMeta } from '@cbtpro/data/syllabus';
import { authStore } from '@/stores/authStore';
import { PDFViewer } from '@/components/common/PdfViewer';
import { PublicPageHeader } from '@/components/layouts/PublicPageHeader';

/* /syllabus/:subject
   1. A subject with syllabus data gets the full syllabus page (the shared SyllabusTemplate).
   2. A subject that only has the official PDF opens in the PDF viewer.
   3. Any other subject shows a "coming soon" page. */
export default function SyllabusSubject() {
  const token = authStore((state) => state.token);
  const { subject: slug } = useParams();
  const page = resolveSyllabus(slug);

  if (page.kind === 'missing') return <Invalid />;

  if (page.kind === 'full') {
    const meta = syllabusMeta(page.syllabus);
    return (
      <>
        <Helmet>
          <title>{`${meta.title} | CBT Pro`}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <PublicPageHeader />
        <SyllabusTemplate
          syllabus={page.syllabus}
          homeHref={token ? '/' : siteUrl('/')}
          practiceHref={siteUrl(`/jamb-past-questions/${slug}`)}
          pdfHref={page.syllabus.pdfUrl}
        />
      </>
    );
  }

  if (page.kind === 'pdf') {
    return (
      <>
        <Helmet>
          <title>{`${page.name} Syllabus | CBT Pro`}</title>
        </Helmet>
        <PDFViewer fileUrl={page.pdfPath} />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${page.name} Syllabus | CBT Pro`}</title>
      </Helmet>
      <PublicPageHeader />
      <SyllabusNotice
        title={`${page.name} syllabus is coming soon`}
        text={`We are still adding the ${page.name} syllabus. In the meantime, you can practise ${page.name} past questions.`}
      >
        <SmartLink to={siteUrl(`/jamb-past-questions/${slug}`)} className="btn btn-primary">Practise {page.name}</SmartLink>
        <Link to="/syllabus" className="btn btn-outline">All syllabuses</Link>
      </SyllabusNotice>
    </>
  );
}
