import { lazy, Suspense } from 'react';
import { Routes, Route, Outlet, Navigate } from 'react-router';
import { ToastProvider } from './components/AuthFeedback';
import AuthLanding from './AuthLanding';
import EmailAuth from './EmailAuth';
import { ForgotPassword } from './ForgotPassword';

const ResetPassword = lazy(() => import('./ResetPassword.jsx'));

import { Loading } from '@/components/feedback/Loading.jsx';

/* Landing + email pages share one toast provider, so a toast raised on one
   screen is never lost when the user moves to the other. */
function AuthLayout() {
  return (
    <ToastProvider>
      <Outlet />
    </ToastProvider>
  );
}

export default function Auth(){
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route index element={<AuthLanding />} />
        <Route path="email" element={<EmailAuth />} />
      </Route>
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={
        <Suspense fallback={<Loading />}>
          <ResetPassword />
        </Suspense>
      } />
      {/* Old /auth/signup links and anything else unknown land on the entry page */}
      <Route path="*" element={<Navigate to="/auth" replace />} />
    </Routes>
  )
}
