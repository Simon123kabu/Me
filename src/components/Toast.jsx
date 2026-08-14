import React, { useEffect } from 'react';

export const Toast = ({ message, type = 'success', onClose, duration = 3500 }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const isError = type === 'error';

  return (
    <div
      className={`sk-toast ${isError ? 'sk-toast--error' : ''}`}
      role="alert"
      aria-live="polite"
    >
      <span className="sk-toast__icon" aria-hidden="true">
        {isError ? (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        )}
      </span>

      <span className="sk-toast__msg">{message}</span>

      <button
        onClick={onClose}
        className="sk-toast__close"
        aria-label="Dismiss notification"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <style>{`
        .sk-toast {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          z-index: 9999;
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.8rem 1rem;
          max-width: 360px;
          background: var(--bg-1);
          border: 1px solid var(--border);
          border-left: 3px solid var(--amber);
          border-radius: var(--r-md);
          box-shadow: var(--shadow-md);
          animation: toastIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          color: var(--text-0);
        }

        .sk-toast--error {
          border-left-color: #e55;
        }

        @keyframes toastIn {
          from {
            opacity: 0;
            transform: translateX(20px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }

        .sk-toast__icon {
          color: var(--amber);
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .sk-toast--error .sk-toast__icon {
          color: #e55;
        }

        .sk-toast__msg {
          font-family: 'Instrument Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-0);
          flex: 1;
          line-height: 1.4;
        }

        .sk-toast__close {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-2);
          display: flex;
          padding: 2px;
          transition: color var(--t-fast);
          flex-shrink: 0;
        }

        .sk-toast__close:hover {
          color: var(--text-0);
        }
      `}</style>
    </div>
  );
};
