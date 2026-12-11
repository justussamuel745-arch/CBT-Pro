import { Navigate, useSearchParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { SUBJECTS_DATA, subjectSlug, siteUrl } from '@cbtpro/data';
import { getSyllabusSubjects, syllabusListMeta } from '@cbtpro/data/syllabus';
import { SyllabusList } from '@cbtpro/ui';
import { authStore } from '@/stores/authStore';
import { PublicPageHeader } from '@/components/layouts/PublicPageHeader';

/* /syllabus: the list of subjects (the page itself is the shared SyllabusList, also used on the public site).
   Old links of the form /syllabus?subject=physics are sent to the new address. */
export default function Syllabus() {
  const token = authStore((state) => state.token);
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
        <title>{`${syllabusListMeta.title} | CBT Pro`}</title>
        <meta name="description" content={syllabusListMeta.description} />
      </Helmet>
      <PublicPageHeader />
      <SyllabusList items={getSyllabusSubjects()} homeHref={token ? '/' : siteUrl('/')} />
    </>
  );
}
