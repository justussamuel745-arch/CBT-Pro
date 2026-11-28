import { useState, useEffect, useRef, useCallback, useMemo, createContext, useContext } from 'react';
import { Ic } from '@/components/common/Icons.jsx';
import './AuthFeedback.css';

/* Toasts, modal and inline alert shared by every auth screen. */

// ─────────────────────────────────────────────────────────────
// TOASTS
// ─────────────────────────────────────────────────────────────
const ToastCtx = createContext(null);

export const useToast = () => {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
};

const TOAST_ICONS = { success: <Ic.Check />, error: <Ic.X />, warning: <Ic.Warn />, info: <Ic.Info /> };
const TOAST_EXIT_MS = 220;
const TOAST_DEFAULT_MS = 4500;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.map((t) => (t.id === id ? { ...t, exiting: true } : t)));
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), TOAST_EXIT_MS);
  }, []);

  const push = useCallback((config) => {
    const id = ++nextId.current;
    const duration = config.duration ?? TOAST_DEFAULT_MS;
    setToasts((list) => [...list, { ...config, id, exiting: false, startedAt: Date.now(), duration }]);
    if (duration > 0) setTimeout(() => dismiss(id), duration);
    return id;
  }, [dismiss]);

  const value = useMemo(() => ({ push, dismiss }), [push, dismiss]);

  return (
    <ToastCtx.Provider value={value}>
      {children}
      <div className="auth-toast-portal" aria-live="polite">
        {toasts.map((t) => (
          <AuthToast key={t.id} {...t} onDismiss={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

function AuthToast({ type = 'success', title, message, duration, startedAt, exiting, onDismiss }) {
  const [pct, setPct] = useState(100);

  useEffect(() => {
    if (!duration) return;
    let raf;
    const tick = () => {
      const remaining = Math.max(0, 100 - ((Date.now() - startedAt) / duration) * 100);
      setPct(remaining);
      if (remaining > 0) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, startedAt]);

  return (
    <div className={`auth-toast auth-toast-${type}${exiting ? ' auth-toast-exiting' : ''}`}>
      <div className="auth-toast-icon-wrap">{TOAST_ICONS[type]}</div>
      <div className="auth-toast-body">
        {title && <div className="auth-toast-title">{title}</div>}
        {message && <div className="auth-toast-msg">{message}</div>}
      </div>
      <button type="button" className="auth-toast-close" aria-label="Dismiss" onClick={onDismiss}>
        <Ic.X />
      </button>
      <div className="auth-toast-progress" style={{ width: `${pct}%` }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MODAL
// ─────────────────────────────────────────────────────────────
function AuthModal({ type, icon, title, message, primaryLabel, secondaryLabel, onPrimary, onSecondary, onClose }) {
  const btnType = type === 'info' ? 'primary' : type;
  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className={`auth-modal-stripe auth-modal-stripe-${type}`} />
        <button type="button" className="auth-modal-close-x" aria-label="Close" onClick={onClose}>
          <Ic.X />
        </button>
        <div className="auth-modal-body">
          <div className={`auth-modal-icon auth-modal-icon-${type}`}>{icon}</div>
          <div className="auth-modal-title">{title}</div>
          <div className="auth-modal-msg">{message}</div>
          <div className="auth-modal-actions">
            {primaryLabel && (
              <button type="button" className={`auth-modal-btn auth-modal-btn-${btnType}`} onClick={onPrimary ?? onClose}>
                {primaryLabel}
              </button>
            )}
            {secondaryLabel && (
              <button type="button" className="auth-modal-btn auth-modal-btn-ghost" onClick={onSecondary ?? onClose}>
                {secondaryLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* State + element for a modal.
   openModal({ type, icon, title, message, primaryLabel, secondaryLabel,
               onPrimary, onSecondary, onDismiss })
   The modal always closes first; the callbacks only add behaviour.
   `message` may be text or JSX. onDismiss runs for the X button / backdrop. */
export function useAuthModal() {
  const [modal, setModal] = useState(null);
  const closeModal = useCallback(() => setModal(null), []);

  const modalElement = modal && (
    <AuthModal
      {...modal}
      onPrimary={() => { closeModal(); modal.onPrimary?.(); }}
      onSecondary={() => { closeModal(); modal.onSecondary?.(); }}
      onClose={() => { closeModal(); modal.onDismiss?.(); }}
    />
  );

  return { openModal: setModal, closeModal, modalElement };
}

// ─────────────────────────────────────────────────────────────
// INLINE ALERT
// ─────────────────────────────────────────────────────────────
const ALERT_ICONS = { error: <Ic.X />, warning: <Ic.Warn />, success: <Ic.Check /> };

export function FormAlert({ kind, title, message, onDismiss }) {
  if (!message) return null;
  return (
    <div className={`auth-alert auth-alert-${kind}`} role="alert">
      <span className="auth-alert-icon">{ALERT_ICONS[kind]}</span>
      <div className="auth-alert-body">
        {title && <div className="auth-alert-title">{title}</div>}
        <span>{message}</span>
      </div>
      {onDismiss && (
        <button type="button" className="auth-alert-dismiss" aria-label="Dismiss" onClick={onDismiss}>
          <Ic.X />
        </button>
      )}
    </div>
  );
}
