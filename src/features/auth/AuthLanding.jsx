import { useState } from 'react';
import { Link } from 'react-router';
import { AuthShell, AuthBrand, AuthHeader } from './components/AuthShell';
import { GoogleAuth } from './components/GoogleAuth';
import './AuthLanding.css';

/* /auth — first screen of every sign in / sign up.
   Google handles both (the account is created on first use);
   email leads to the tabbed sign in / sign up page. */
export default function AuthLanding() {
  const [googleBusy, setGoogleBusy] = useState(false);

  return (
    <>
      <title>Sign in or sign up - CBT Pro</title>

      <AuthShell>
        <AuthBrand />
        <AuthHeader
          title="Welcome to CBT Pro"
          description="Practice JAMB past questions, simulate the real UTME CBT exam and get step-by-step help from Astra AI. Free to start."
        />

        <div className="auth-actions">
          <GoogleAuth onBusyChange={setGoogleBusy} />

          <div className="auth-divider"><span>or</span></div>

          <Link
            to="/auth/email"
            className="auth-email-btn"
            aria-disabled={googleBusy}
            tabIndex={googleBusy ? -1 : undefined}
            onClick={(event) => { if (googleBusy) event.preventDefault(); }}
          >
            <i className="fa-regular fa-envelope" aria-hidden="true"></i>
            Continue with email
          </Link>
        </div>
      </AuthShell>
    </>
  );
}
