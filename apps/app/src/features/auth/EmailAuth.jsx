import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router';
import { AuthShell, AuthHeader } from './components/AuthShell';
import { SigninForm } from './forms/SigninForm';
import { SignupForm } from './forms/SignupForm';
import './EmailAuth.css';

const SIGNIN = 'signin';
const SIGNUP = 'signup';

/* Everything that changes between sign in and sign up lives here */
const MODE_CONTENT = {
  [SIGNIN]: {
    title: 'Welcome Back',
    description: 'Access your mock tests, AI tutor, and results.',
    switchPrompt: 'Don\'t have an account?',
    switchLabel: 'Sign up free',
    switchTo: SIGNUP,
    pageTitle: 'Sign in',
  },
  [SIGNUP]: {
    title: 'Create your account',
    description: 'Create your account to start practicing.',
    switchPrompt: 'Already have an account?',
    switchLabel: 'Sign in',
    switchTo: SIGNIN,
    pageTitle: 'Sign up',
  },
};

/* /auth/email — sign in (default) or sign up, switched with the link at the
   bottom. The mode lives in ?mode=signup so it survives a refresh. */
export default function EmailAuth() {
  const [searchParams, setSearchParams] = useSearchParams();
  const mode = searchParams.get('mode') === SIGNUP ? SIGNUP : SIGNIN;
  const content = MODE_CONTENT[mode];

  const selectMode = useCallback(
    (next) => setSearchParams(next === SIGNUP ? { mode: SIGNUP } : {}, { replace: true }),
    [setSearchParams]
  );
  const showSignin = useCallback(() => selectMode(SIGNIN), [selectMode]);
  const showSignup = useCallback(() => selectMode(SIGNUP), [selectMode]);

  return (
    <>
      <title>{`${content.pageTitle} with email - CBT Pro`}</title>

      <AuthShell>
        <Link to="/auth" className="auth-back">
          <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> All sign-in options
        </Link>

        <AuthHeader title={content.title} description={content.description} />

        {mode === SIGNIN
          ? <SigninForm onCreateAccount={showSignup} />
          : <SignupForm onAccountCreated={showSignin} />}

        <div className="auth-footer">
          {content.switchPrompt}{' '}
          <button type="button" className="auth-link-btn" onClick={() => selectMode(content.switchTo)}>
            {content.switchLabel}
          </button>
        </div>
      </AuthShell>
    </>
  );
}
