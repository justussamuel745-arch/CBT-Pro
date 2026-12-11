import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router';
import { Invalid, Loading } from '@cbtpro/ui';
import HomePage from '@pages/HomePage';
import About  from '@pages/About';
import HelpCenter  from '@pages/HelpCenter';
import Terms from '@pages/Terms';
import PrivacyPolicy from '@pages/PrivacyPolicy';
import Disclaimer from '@pages/Disclaimer';
import Syllabus from '@pages/Syllabus';
import SyllabusSubject from '@pages/SyllabusSubject';
import JambPastQuestions  from '@pages/JambPastQuestions';
import SubjectPastQuestions from '@/features/subjectPastQuestions/SubjectPastQuestions';
import TopicPastQuestions from '@/features/subjectPastQuestions/TopicPastQuestions'
import YearPastQuestions from '@/features/subjectPastQuestions/YearPastQuestions'
import FilteredPastQuestions from '@/features/subjectPastQuestions/FilteredPastQuestions'
import SharedQuestionPage from '@/features/subjectPastQuestions/SharedQuestionPage'

// The novel notes are long, so the page loads on demand
const Novel = lazy(() => import('@pages/Novel'));

function WebRouter() {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="/about" element={<About />} />
      <Route path="/help" element={<HelpCenter />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/disclaimer" element={<Disclaimer />} />
      <Route path="/syllabus" element={<Syllabus />} />
      <Route path="/syllabus/:subject" element={<SyllabusSubject />} />
      <Route
        path="/novel/:novel"
        element={
          <Suspense fallback={<Loading />}>
            <Novel />
          </Suspense>
        }
      />
      <Route path="/jamb-past-questions" element={<JambPastQuestions />} />
      <Route path="/jamb-past-questions/:slug" element={<SubjectPastQuestions />} />
      <Route path="/jamb-past-questions/:slug/questions" element={<FilteredPastQuestions />} />
      <Route path="/shared-question/:questionId/:subject" element={<SharedQuestionPage />} />
      <Route path="/shared-question" element={<SharedQuestionPage />} />

      <Route path="/jamb-past-questions/:slug/topic/:topicSlug" element={<TopicPastQuestions />} />
      <Route path="/jamb-past-questions/:slug/year/:year" element={<YearPastQuestions />} />
      <Route path="*" element={<Invalid />} />
    </Routes>
  )
}

export default WebRouter
