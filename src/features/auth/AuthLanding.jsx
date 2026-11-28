import { useState } from 'react';
import { Link } from 'react-router';
import { AuthShell, AuthHeader } from './components/AuthShell';
import { GoogleAuth } from './components/GoogleAuth';
import './AuthLanding.css';

const FEATURES = [
  { icon: 'fa-book-open', label: 'Past questions' },
  { icon: 'fa-stopwatch', label: 'Timed CBT mocks' },
  { icon: 'fa-wand-magic-sparkles', label: 'Astra AI help' },
];

/* /auth — first screen of every sign in / sign up.
   Google handles both (the account is created on first use);
   email leads to the sign in / sign up page. */
export default function AuthLanding() {
  const [googleBusy, setGoogleBusy] = useState(false);

  return (
    <>
      <title>Sign in or sign up - CBT Pro</title>

      <AuthShell>
        <AuthHeader
          title="Ace your JAMB UTME"
          description="Everything you need to prepare, in one place. Free to start."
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

        <ul className="auth-features">
          {FEATURES.map((feature) => (
            <li key={feature.label}>
              <i className={`fa-solid ${feature.icon}`} aria-hidden="true"></i>
              {feature.label}
            </li>
          ))}
        </ul>
      </AuthShell>
    </>
  );
}
