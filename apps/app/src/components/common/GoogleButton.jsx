import { useRef } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useElementWidth } from '@/hooks/useElementWidth';
import './GoogleButton.css';

// Google only renders its button between these widths (px)
const GOOGLE_MIN_WIDTH = 200;
const GOOGLE_MAX_WIDTH = 400;

function GoogleLogo() {
  return (
    <svg className="google-btn-logo" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

/* Google sign-in button that is styled by the app (so it follows light / dark
   mode through the design tokens) while Google still handles the click.
   Google's own button is an iframe that cannot be restyled (in dark mode it
   shows a white box behind the G logo), so the real one is laid invisibly on
   top of this button and receives the click.
   Props: label, loading, loadingLabel and any <GoogleLogin /> prop
   (onSuccess, onError, auto_select, ...). */
export function GoogleButton({ label = 'Continue with Google', loading = false, loadingLabel = 'Signing in…', ...loginProps }) {
  const ref = useRef(null);
  const width = useElementWidth(ref, { min: GOOGLE_MIN_WIDTH, max: GOOGLE_MAX_WIDTH, initial: 320 });

  return (
    <div className={`google-btn${loading ? ' is-loading' : ''}`} ref={ref}>
      <span className="google-btn-face" aria-hidden={loading ? undefined : true} role={loading ? 'status' : undefined}>
        {loading ? <span className="google-btn-spinner" /> : <GoogleLogo />}
        <span className="google-btn-label">{loading ? loadingLabel : label}</span>
      </span>

      {!loading && (
        <div className="google-btn-overlay">
          <GoogleLogin width={width} text="continue_with" logo_alignment="center" {...loginProps} />
        </div>
      )}
    </div>
  );
}
