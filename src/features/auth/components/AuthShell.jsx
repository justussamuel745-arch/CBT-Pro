import { Link } from 'react-router';
import './AuthShell.css';

/* Centered page + card shared by every auth screen.
   The card opens with a brand band holding the logo. */
export function AuthShell({ children }) {
  return (
    <main className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-hero">
            <Link to="/" className="logo auth-brand" aria-label="CBT Pro home">
              CBT Pro
            </Link>
          </div>
          <div className="auth-card-body">{children}</div>
        </div>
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
