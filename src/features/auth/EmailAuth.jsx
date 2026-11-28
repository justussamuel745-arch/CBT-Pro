import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router';
import { AuthShell, AuthBrand, AuthHeader } from './components/AuthShell';
import { AuthTabs, getTabIds } from './components/AuthTabs';
import { SigninForm } from './forms/SigninForm';
import { SignupForm } from './forms/SignupForm';
import './EmailAuth.css';

const SIGNIN = 'signin';
const SIGNUP = 'signup';
const ID_PREFIX = 'email-auth';

const TABS = [
  { id: SIGNIN, label: 'Sign In' },
  { id: SIGNUP, label: 'Sign Up' },
];

/* Everything that changes between the two tabs lives here */
const TAB_CONTENT = {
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

/* /auth/email — sign in and sign up behind tabs (sign in first).
   The active tab lives in ?tab=signup so it survives a refresh. */
export default function EmailAuth() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') === SIGNUP ? SIGNUP : SIGNIN;
  const content = TAB_CONTENT[tab];

  const selectTab = useCallback(
    (next) => setSearchParams(next === SIGNUP ? { tab: SIGNUP } : {}, { replace: true }),
    [setSearchParams]
  );
  const showSignin = useCallback(() => selectTab(SIGNIN), [selectTab]);
  const showSignup = useCallback(() => selectTab(SIGNUP), [selectTab]);

  return (
    <>
      <title>{`${content.pageTitle} with email - CBT Pro`}</title>

      <AuthShell>
        <Link to="/auth" className="auth-back">
          <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> All sign-in options
        </Link>

        <AuthBrand />
        <AuthHeader title={content.title} description={content.description} />

        <AuthTabs
          tabs={TABS}
          value={tab}
          onChange={selectTab}
          idPrefix={ID_PREFIX}
          label="Sign in or sign up"
        />

        <div
          role="tabpanel"
          id={getTabIds(ID_PREFIX, tab).panel}
          aria-labelledby={getTabIds(ID_PREFIX, tab).tab}
        >
          {tab === SIGNIN
            ? <SigninForm onCreateAccount={showSignup} />
            : <SignupForm onAccountCreated={showSignin} />}
        </div>

        <div className="auth-footer">
          {content.switchPrompt}{' '}
          <button type="button" className="auth-link-btn" onClick={() => selectTab(content.switchTo)}>
            {content.switchLabel}
          </button>
        </div>
      </AuthShell>
    </>
  );
}
