import { useState } from 'react';
import { Ic } from '@/components/common/Icons.jsx';
import './AuthForm.css';

/* Building blocks shared by the sign in and sign up forms. */

export function AuthForm({ children, ...props }) {
  return (
    <form className="auth-form" noValidate {...props}>
      {children}
    </form>
  );
}

/* Inline validation message under a field */
export function FieldError({ children }) {
  if (!children) return null;
  return <div className="auth-field-error"><Ic.X />{children}</div>;
}

/* Label + input + error (+ optional hint / extra content as children).
   `togglable` adds a show / hide button for password inputs.
   `optional` puts an "Optional" tag on the top right of the input border. */
export function AuthField({ id, label, error, success, hint, optional = false, togglable = false, type = 'text', children, ...inputProps }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="auth-form-group">
      <label className="auth-form-label" htmlFor={id}>{label}</label>

      <div className={`auth-input-wrap${togglable ? ' has-toggle' : ''}`}>
        <input
          id={id}
          type={togglable && visible ? 'text' : type}
          className={`auth-form-input${error ? ' auth-input-error' : ''}${success ? ' auth-input-success' : ''}`}
          aria-invalid={error ? true : undefined}
          {...inputProps}
        />
        {optional && <span className="auth-optional-tag">Optional</span>}
        {togglable && (
          <button
            type="button"
            className="auth-password-toggle"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => setVisible((v) => !v)}
          >
            <i className={`fas ${visible ? 'fa-eye-slash' : 'fa-eye'}`}></i>
          </button>
        )}
      </div>

      <FieldError>{error}</FieldError>
      {hint && <div className="auth-field-hint"><Ic.Check />{hint}</div>}
      {children}
    </div>
  );
}

/* Gradient submit button with a built-in loading state */
export function AuthSubmit({ loading, loadingLabel, children, ...props }) {
  return (
    <button type="submit" className="auth-submit" {...props}>
      {loading ? <><span className="auth-spinner" /> {loadingLabel}</> : children}
    </button>
  );
}

/* Classes / icons that map <EmailVerifyField /> onto the shared styles above */
export const EMAIL_FIELD_CLASSES = {
  group: 'auth-form-group',
  label: 'auth-form-label',
  input: 'auth-form-input',
  inputError: 'auth-input-error',
  fieldError: 'auth-field-error',
  fieldSuccess: 'auth-field-hint',
  spinner: 'auth-spinner',
  submit: 'auth-submit',
};

export const EMAIL_FIELD_ICONS = { error: <Ic.X />, success: <Ic.Check /> };
