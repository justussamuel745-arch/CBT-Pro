import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router';
import { Loading, Invalid } from '@cbtpro/ui';
import { ProtectRoutes } from './ProtectRoutes';
import { ProtectExamRoutes } from './ProtectExamRoutes';
import Feedback from '@pages/Feedback';
import Payment from '@pages/Payment';
import Bookmark  from '@pages/Bookmark';
import History from '@pages/History';
import Syllabus from '@pages/Syllabus';
import SyllabusSubject from '@pages/SyllabusSubject';
import Dashboard from '@pages/Dashboard';
import Install from '@pages/Install';
import Notifications  from '@pages/Notifications';

import Auth  from '@/features/auth/Auth';
import ExamPlanners from '@/features/examPlanner/ExamPlanners';
import Practice from '@/features/practice/Practice';
import  Study from '@/features/study/Study';
import Settings from '@/features/settings/Settings';
import ExamSimulator from '@/features/simulator/ExamSimulator';
import StudySimulator from '@/features/simulator/StudySimulator';

const Delete = lazy(() => import('@/features/settings/Delete.jsx'));
const Novel = lazy(() => import('@pages/Novel'));
import { authStore } from '@/stores/authStore';

/* The public pages (home, about, legal, help, past questions) now live on the
   public site (www). Visitors who are not signed in are sent to the sign-in page. */
function AppRouter() {
  const token = authStore(state => state.token)
  return (
    <Routes>
      <Route index element={token ? <Dashboard /> : <Navigate to="/auth" replace />} />
      <Route path="/auth/*" element={<Auth />} />
      <Route path="/install" element={<Install />} />

      {/* Open to everyone, so the public site can link to them */}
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

      <Route element={<ProtectRoutes />}>
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/study/*" element={<Study />} />
        <Route path="/study-simulator" element={<StudySimulator />} />
        <Route path="/practice/*" element={<Practice />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/bookmark" element={<Bookmark />} />
        <Route path="/history" element={<History />} />
        <Route path="/exam-planner/*" element={<ExamPlanners />} />
        <Route element={<ProtectExamRoutes />}>
          <Route path="/simulator" element={<ExamSimulator />} />
        </Route>
        <Route
          path="/delete"
          element={
            <Suspense fallback={<Loading />}>
              <Delete />
            </Suspense>
          }
        />
      </Route>
      <Route path="*" element={<Invalid />} />
    </Routes>
  )
}

export default AppRouter
