import { useState } from 'react';
import { Ic } from '@/components/common/Icons.jsx';
import { EmailVerifyField } from '@/components/common/EmailVerifyField';
import { AuthForm, AuthField, AuthSubmit, EMAIL_FIELD_CLASSES, EMAIL_FIELD_ICONS } from '../components/AuthForm';
import { FormAlert, useAuthModal, useToast } from '../components/AuthFeedback';
import { EMAIL_RE, PENDING_VERIFICATION_KEY } from '@/hooks/useEmailVerification';
import { authStore } from '@/stores/authStore';
import { passwordStrength } from '@lib/utils/passwordStrength';
import { getFieldErrors } from '@lib/api/errors';
import { sendEmailCode, verifyEmailCode } from '@lib/api/authApi.js';
import './SignupForm.css';

function validateSignUp({ fullName, email, phoneNumber, password, confirm, emailVerified }) {
  const errs = {};
  if (!fullName.trim()) errs.fullName = 'Enter your full name.';
  if (!email.trim()) errs.email = 'Enter your email address.';
  else if (!EMAIL_RE.test(email)) errs.email = 'That doesn\'t look like a valid email.';
  else if (!emailVerified) errs.email = 'Verify your email address to continue.';
  // Phone number is optional — only validated when something is typed
  if (phoneNumber.trim() && !/^0[789][01]\d{8}$/.test(phoneNumber.replace(/\s/g, ''))) errs.phoneNumber = 'Enter a valid Nigerian phone number (e.g. 08012345678).';
  if (!password) errs.password = 'Choose a password.';
  else if (password.length < 6) errs.password = 'Password must be at least 6 characters.';
  if (!confirm) errs.confirm = 'Confirm your password.';
  else if (confirm !== password) errs.confirm = 'Passwords don\'t match.';
  return errs;
}

/* Email sign up. `onAccountCreated` switches to the sign in tab. */
export function SignupForm({ onAccountCreated }) {
  const pendingVerification = JSON.parse(localStorage.getItem(PENDING_VERIFICATION_KEY));
  const pendingEmail = pendingVerification?.email;
  const requestedTimeInMilliSec = pendingVerification?.requestedTimeInMilliSec;

  if (requestedTimeInMilliSec && Date.now() > requestedTimeInMilliSec) {
    localStorage.removeItem(PENDING_VERIFICATION_KEY);
  }

  const signup = authStore((state) => state.signup);
  const toast = useToast();
  const { openModal, modalElement } = useAuthModal();

  const [fields, setFields] = useState({ fullName: '', email: pendingEmail ?? '', phoneNumber: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formAlert, setFormAlert] = useState(null);
  const [verifiedEmail, setVerifiedEmail] = useState(null);

  const set = (key, value) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => { const next = { ...prev }; delete next[key]; return next; });
    setFormAlert(null);
  };
  const onChange = (key) => (event) => set(key, event.target.value);

  const handleEmailVerified = (email) => {
    setVerifiedEmail(email);
    if (email) {
      setErrors((prev) => { const next = { ...prev }; delete next.email; return next; });
      setFormAlert(null);
    }
  };

  const strength = passwordStrength(fields.password);
  const passwordsMatch = Boolean(fields.password) && fields.password === fields.confirm;

  function showSignUpResult(scenario) {
    const name = fields.fullName || 'there';
    switch (scenario) {
      case 'success': {
        const finish = () => {
          toast.push({ type: 'success', title: 'Account created', message: `Welcome to the platform, ${name}!`, duration: 5000 });
          onAccountCreated();
        };
        openModal({
          type: 'success',
          icon: <Ic.Mail2 />,
          title: 'Account created',
          message: <>Your account is ready, <strong>{name}</strong>. Sign in with your email and password to start practicing.</>,
          primaryLabel: 'Sign in',
          onPrimary: finish,
          onDismiss: finish,
        });
        break;
      }
      case 'email_taken':
        setErrors({ email: 'This email is already registered.' });
        setFormAlert({ kind: 'error', title: 'Email already in use', message: 'An account with this email already exists. Sign in instead, or use a different email address.' });
        toast.push({ type: 'error', title: 'Email taken', message: 'Try signing in instead.' });
        break;
      case 'network':
        setFormAlert({ kind: 'error', title: 'No internet connection', message: 'We couldn\'t reach the server. Check your connection and try again.' });
        toast.push({ type: 'error', title: 'Connection failed', message: 'Server unreachable. Check your internet.' });
        break;
      case 'too_many_attempt':
        openModal({
          type: 'warning',
          icon: <Ic.Key />,
          title: 'Too many attempts',
          message: <>You&apos;ve made too many failed sign-in attempts. Your account is temporarily locked for <strong>15 minutes</strong> to protect your data.</>,
          secondaryLabel: 'Wait and try again',
        });
        break;
      case 'unverified_email':
        setFormAlert({ kind: 'error', title: 'Email not verified', message: 'Click the verify button below the email input to verify your email and continue.' });
        break;
      case 'server_error':
        openModal({
          type: 'error',
          icon: <Ic.Warn />,
          title: 'Something went wrong',
          message: <>We ran into an unexpected error while creating your account. Your details were <strong>not saved</strong>. Please try again in a moment.</>,
          primaryLabel: 'Try again',
          onPrimary: () => toast.push({ type: 'info', title: 'Retrying…', message: 'Give it another go.' }),
        });
        toast.push({ type: 'error', title: 'Server error (500)', message: 'Please try again shortly.' });
        break;
      default:
        setFormAlert({ kind: 'error', title: 'Could not create account', message: typeof scenario === 'string' ? scenario : 'Something went wrong. Please try again.' });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const errs = validateSignUp({ ...fields, emailVerified: verifiedEmail });
    const count = Object.keys(errs).length;
    if (count) {
      setErrors(errs);
      setFormAlert({ kind: 'error', title: 'Fix the errors above', message: `${count} field${count > 1 ? 's need' : ' needs'} your attention before you can continue.` });
      return;
    }

    setLoading(true);
    setFormAlert(null);
    try {
      // The phone number is optional, so it is left out when empty
      const { phoneNumber, ...rest } = fields;
      await signup(phoneNumber.trim() ? fields : rest);
      // for tracking completed sign up with umami
      window.umami?.track('signup_completed');
      showSignUpResult('success');
    } catch (err) {
      // The frontend already validates, so server side validation errors
      // are simply shown on their fields.
      const fieldErrors = getFieldErrors(err);
      if (fieldErrors) {
        setErrors(fieldErrors);
        return;
      }
      console.error('Error:', err);
      if (!err.status) showSignUpResult('network');
      else if (err.status === 429) showSignUpResult('too_many_attempt');
      else if (err.status >= 500) showSignUpResult('server_error');
      else showSignUpResult(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <AuthForm onSubmit={handleSubmit}>
        {formAlert && <FormAlert {...formAlert} onDismiss={() => setFormAlert(null)} />}

        <AuthField
          id="fullname"
          label="Full Name"
          placeholder="Enter your full name"
          autoComplete="name"
          value={fields.fullName}
          error={errors.fullName}
          onChange={onChange('fullName')}
        />

        <EmailVerifyField
          id="email"
          email={fields.email}
          onEmailChange={(value) => set('email', value)}
          error={errors.email}
          onSendCode={sendEmailCode}
          onVerifyCode={verifyEmailCode}
          onVerifiedChange={handleEmailVerified}
          classes={EMAIL_FIELD_CLASSES}
          icons={EMAIL_FIELD_ICONS}
        />

        <AuthField
          id="phone"
          type="tel"
          label="Phone Number"
          optional
          placeholder="08012345678"
          autoComplete="tel"
          value={fields.phoneNumber}
          error={errors.phoneNumber}
          onChange={onChange('phoneNumber')}
        />

        <AuthField
          id="password"
          type="password"
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          value={fields.password}
          error={errors.password}
          onChange={onChange('password')}
        >
          {fields.password && !errors.password && (
            <div className="signup-strength">
              <div className="signup-strength-bar">
                <div className="signup-strength-fill" style={{ width: `${strength.pct}%`, background: strength.color }} />
              </div>
              <div className="signup-strength-label" style={{ color: strength.color }}>{strength.label}</div>
            </div>
          )}
        </AuthField>

        <AuthField
          id="confirm-password"
          type="password"
          label="Confirm Password"
          placeholder="Confirm your password"
          autoComplete="new-password"
          value={fields.confirm}
          error={errors.confirm}
          success={!errors.confirm && passwordsMatch}
          hint={passwordsMatch && !errors.confirm ? 'Passwords match.' : null}
          onChange={onChange('confirm')}
        />

        <AuthSubmit loading={loading} loadingLabel="Creating account…" disabled={loading}>
          Create account
        </AuthSubmit>
      </AuthForm>

      {modalElement}
    </>
  );
}
