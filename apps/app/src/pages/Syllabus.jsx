import { Link, Navigate, useSearchParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { SUBJECTS_DATA, formatName, subjectSlug, hasPdfSyllabus } from '@cbtpro/data';
import { PublicPageHeader } from '@/components/layouts/PublicPageHeader';
import { getSyllabus } from '@lib/data/syllabus';
import './Syllabus.css'

const hasSyllabus = (subject) =>
  subject.id !== 'LEKKI001' && (hasPdfSyllabus(subject) || Boolean(getSyllabus(subjectSlug(subject.name))));

/* /syllabus: the list of subjects. Each card opens /syllabus/:subject.
   Old links of the form /syllabus?subject=physics are sent to the new address. */
export default function Syllabus() {
  const [searchParams] = useSearchParams();
  const legacySubject = searchParams.get('subject');

  if (legacySubject) {
    const match = SUBJECTS_DATA.find(
      (s) => s.id !== 'LEKKI001' && s.name.toLowerCase() === legacySubject.toLowerCase()
    );
    return <Navigate to={match ? `/syllabus/${subjectSlug(match.name)}` : '/syllabus'} replace />;
  }

  return (
    <>
      <Helmet>
        <title>JAMB Syllabus | CBT Pro</title>
        <meta
          name="description"
          content="Browse the JAMB UTME syllabus for each subject, with the topics and objectives you can be tested on."
        />
      </Helmet>

      <PublicPageHeader />

      <div className="syllabus-wrapper">
        <div className="syllabus-header">
          <h1 className="syllabus-title">JAMB Syllabus</h1>
          <p className="syllabus-subtitle">Tap any subject to see its syllabus</p>
        </div>

        <div className="syllabus-grid">
          {SUBJECTS_DATA.filter(hasSyllabus).map((subject) => {
            const slug = subjectSlug(subject.name);
            return (
              <Link className="syllabus-card" key={subject.id} to={`/syllabus/${slug}`}>
                {getSyllabus(slug) && <span className="syllabus-badge">Full syllabus</span>}
                <div className="syllabus-card-icon subject-logo" dangerouslySetInnerHTML={{ __html: subject.icon }} />
                <h3 className="syllabus-card-title">{formatName(subject.name)}</h3>
                <p className="syllabus-card-desc">{[...subject.topics].splice(0, 2).join(', ').slice(0, 30)}...</p>
                <span className="syllabus-btn">View Syllabus →</span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  )
}
