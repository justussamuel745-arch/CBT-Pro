import { Link, useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { Invalid, SmartLink } from '@cbtpro/ui';
import { findSubjectBySlug, formatName, siteUrl, hasPdfSyllabus } from '@cbtpro/data';
import { PDFViewer } from '@/components/common/PdfViewer';
import { PublicPageHeader } from '@/components/layouts/PublicPageHeader';
import { SyllabusTemplate } from '@/components/syllabus/SyllabusTemplate';
import { getSyllabus, syllabusPdfUrl } from '@lib/data/syllabus';
import '@/components/syllabus/SyllabusTemplate.css';

function SyllabusUnavailable({ name, slug }) {
  return (
    <>
      <Helmet>
        <title>{`${name} Syllabus | CBT Pro`}</title>
      </Helmet>
      <PublicPageHeader />
      <main className="syl-empty">
        <h1>{name} syllabus is coming soon</h1>
        <p>We are still adding the {name} syllabus. In the meantime, you can practise {name} past questions.</p>
        <div className="syl-actions" style={{ justifyContent: 'center' }}>
          <SmartLink to={siteUrl(`/jamb-past-questions/${slug}`)} className="btn btn-primary">Practise {name}</SmartLink>
          <Link to="/syllabus" className="btn btn-outline">All syllabuses</Link>
        </div>
      </main>
    </>
  );
}

/* /syllabus/:subject
   1. A subject with syllabus data gets the full syllabus page (SyllabusTemplate).
   2. A subject that only has the official PDF still opens in the PDF viewer, as before.
   3. Any other subject shows a "coming soon" page. */
export default function SyllabusSubject() {
  const { subject: slug } = useParams();
  const syllabus = getSyllabus(slug);
  const subject = findSubjectBySlug(slug);

  if (syllabus) return <SyllabusTemplate syllabus={syllabus} />;
  if (!subject) return <Invalid />;

  const name = formatName(subject.name);

  if (hasPdfSyllabus(subject)) {
    return (
      <>
        <Helmet>
          <title>{`${name} Syllabus | CBT Pro`}</title>
        </Helmet>
        <PDFViewer fileUrl={syllabusPdfUrl(subject)} />
      </>
    );
  }

  return <SyllabusUnavailable name={name} slug={slug} />;
}
