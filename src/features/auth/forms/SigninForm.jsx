import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Ic } from '@/components/common/Icons.jsx';
import { AuthForm, AuthField, AuthSubmit } from '../components/AuthForm';
import { FormAlert, useAuthModal, useToast } from '../components/AuthFeedback';
import { useAuthSession } from '../hooks/useAuthSession';
import { authStore } from '@/stores/authStore';
import { getFieldErrors } from '@lib/api/errors';
import { EMAIL_RE } from '@/hooks/useEmailVerification';

function validate(email, password) {
  const errors = {};
  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_RE.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
}

/* Email + password sign in. `onCreateAccount` switches to the sign up tab. */
export function SigninForm({ onCreateAccount }) {
  const signin = authStore((state) => state.signin);
  const loadSession = useAuthSession();
  const navigate = useNavigate();
  const toast = useToast();
  const { openModal, modalElement } = useAuthModal();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});
  const [formAlert, setFormAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const goHome = () => navigate('/');

  function change(field, setter) {
    return (event) => {
      setter(event.target.value);
      setFormAlert(null);
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    };
  }

  function showSignInError(err) {
    if (err.message === 'GOOGLE_SIGNIN_REQUIRED') {
      openModal({
        type: 'error',
        icon: <Ic.X />,
        title: 'Sign in with Google',
        message: 'This email is linked to a Google account. To continue, go back and use the "Continue with Google" button. After signing in, you can add a password later from your account settings if you wish.',
        primaryLabel: 'Continue with Google',
        secondaryLabel: 'Close',
        onPrimary: () => navigate('/auth'),
      });
    } else if (err.message === 'invalid_credential') {
      openModal({
        type: 'error',
        icon: <Ic.X />,
        title: 'Invalid email or password',
        message: 'The email or password you entered is incorrect. Please check your details and try again.',
        primaryLabel: 'Try again',
        secondaryLabel: 'Create account',
        onSecondary: onCreateAccount,
      });
    } else if (err.status === 429) {
      openModal({
        type: 'warning',
        icon: <Ic.Key />,
        title: 'Too many attempts',
        message: <>You&apos;ve made too many failed sign-in attempts. Your account is temporarily locked for <strong>15 minutes</strong> to protect your data.</>,
        secondaryLabel: 'Wait and try again',
      });
    } else {
      setFormAlert({
        kind: 'error',
        title: 'Sign in failed',
        message: 'Something went wrong. Please try again.',
      });
      toast.push({
        type: 'error',
        title: 'Sign in failed',
        message: 'Check your details and try again.',
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const errs = validate(email, password);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setFormAlert(null);
    setErrors({});
    try {
      await signin({ email, password });
      await loadSession();

      openModal({
        type: 'success',
        icon: '✓',
        title: 'Welcome back!',
        message: <>You&apos;re signed in as <strong>{email}</strong>. Go to your Dashboard…</>,
        primaryLabel: 'Go to your Dashboard',
        onPrimary: goHome,
        onDismiss: goHome,
      });
    } catch (err) {
      const fieldErrors = getFieldErrors(err);
      if (fieldErrors) {
        setErrors(fieldErrors);
        return;
      }
      showSignInError(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <AuthForm onSubmit={handleSubmit}>
        {formAlert && <FormAlert {...formAlert} onDismiss={() => setFormAlert(null)} />}

        <AuthField
          id="si-email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          error={errors.email}
          onChange={change('email', setEmail)}
        />

        <AuthField
          id="si-password"
          type="password"
          togglable
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          error={errors.password}
          onChange={change('password', setPassword)}
        />

        <div className="auth-form-row">
          <div className="auth-checkbox-group">
            <input
              type="checkbox"
              id="si-remember"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <label htmlFor="si-remember">Remember me</label>
          </div>
          <Link to="/auth/forgot-password" className="auth-forgot-link">
            Forgot password?
          </Link>
        </div>

        <AuthSubmit loading={loading} loadingLabel="Signing in…" disabled={loading}>
          Sign In
        </AuthSubmit>
      </AuthForm>

      {modalElement}
    </>
  );
}
