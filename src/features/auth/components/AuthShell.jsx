import { Link } from 'react-router';
import './AuthShell.css';

/* Brand mark shown at the top of every auth card. */
export function AuthBrand() {
  return (
    <Link to="/" className="logo auth-brand" aria-label="CBT Pro home">
      CBT Pro
    </Link>
  );
}

/* Centered page + card used by every auth screen. */
export function AuthShell({ children }) {
  return (
    <main className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-card">{children}</div>
      </div>
    </main>
  );
}

export function AuthHeader({ title, description }) {
  return (
    <div className="auth-header">
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
