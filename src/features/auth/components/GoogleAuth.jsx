import { useRef, useState, memo } from 'react';
import { useNavigate } from 'react-router';
import { ThemedGoogleLogin } from '@/components/common/ThemedGoogleLogin';
import { useElementWidth } from '@/hooks/useElementWidth';
import { useToast } from './AuthFeedback';
import { useAuthSession } from '../hooks/useAuthSession';
import { getErrorMessage } from '@lib/api/errors';
import { authStore } from '@/stores/authStore';
import './GoogleAuth.css';

// Google only renders its button between these widths (px)
const GOOGLE_MIN_WIDTH = 200;
const GOOGLE_MAX_WIDTH = 400;

function getGoogleAuthToast(error) {
  // Network failure — request never reached the server
  if (!error.status) {
    return {
      type: 'error',
      title: 'No connection',
      message: 'Check your internet connection and try again.',
    };
  }

  switch (error.status) {
    case 400:
      return {
        type: 'error',
        title: 'Google sign-in failed',
        message: getErrorMessage(error, 'We couldn\'t verify your Google account. Please try again.'),
      };

    case 401:
      return {
        type: 'error',
        title: 'Session expired',
        message: 'Your Google sign-in expired before it could be verified. Please try again.',
      };

    case 403:
      return {
        type: 'error',
        title: 'Access denied',
        message: 'This Google account isn\'t authorized to continue. Contact support if this seems wrong.',
      };

    case 404:
      return {
        type: 'error',
        title: 'Something went wrong',
        message: 'We couldn\'t find your account details. Please try again or use email instead.',
      };

    case 409:
      return {
        type: 'warning',
        title: 'Account already exists',
        message: 'An account with this email already exists using a different sign-in method. Try signing in with your email and password instead.',
      };

    case 429:
      return {
        type: 'warning',
        title: 'Too many attempts',
        message: 'You\'ve tried this too many times. Please wait a few minutes before trying again.',
      };

    case 500:
    case 502:
    case 503:
      return {
        type: 'error',
        title: 'Server error',
        message: 'Something went wrong on our end. Please try again in a moment.',
      };

    default:
      return {
        type: 'error',
        title: 'Sign-in failed',
        message: getErrorMessage(error, 'Something went wrong. Please try again.'),
      };
  }
}

function GoogleButtonLoading() {
  return (
    <button type="button" className="gsi-btn" aria-busy="true" disabled data-testid="google-loading">
      <span className="gsi-spinner" aria-hidden="true" />
      <span className="gsi-text">Signing in…</span>
    </button>
  );
}

/* "Continue with Google" — one button for both sign in and sign up.
   The backend creates the account on first use.
   onBusyChange(boolean) lets the parent disable its other actions meanwhile. */
export const GoogleAuth = memo(function GoogleAuth({ onBusyChange }) {
  const googleAuth = authStore((state) => state.googleAuth);
  const loadSession = useAuthSession();
  const wrapRef = useRef(null);
  const width = useElementWidth(wrapRef, { min: GOOGLE_MIN_WIDTH, max: GOOGLE_MAX_WIDTH, initial: 360 });
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const setBusy = (busy) => {
    setIsLoading(busy);
    onBusyChange?.(busy);
  };

  async function handleSuccess(credentialResponse) {
    try {
      setBusy(true);
      await googleAuth(credentialResponse);
      await loadSession().catch(() => {});
      navigate('/');
    } catch (error) {
      toast.push(getGoogleAuthToast(error));
    } finally {
      setBusy(false);
    }
  }

  function handleError() {
    toast.push({
      type: 'error',
      title: 'Google sign-in cancelled',
      message: 'The Google sign-in window was closed or failed to load. Please try again.',
    });
  }

  return (
    <div className="auth-google-wrap" ref={wrapRef}>
      {isLoading
        ? <GoogleButtonLoading />
        : (
          <ThemedGoogleLogin
            width={width}
            text="continue_with"
            logo_alignment="center"
            onSuccess={handleSuccess}
            onError={handleError}
          />
        )}
    </div>
  );
});
