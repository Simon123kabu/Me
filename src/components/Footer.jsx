import React from 'react';

export const Footer = ({ personalData }) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();

  return (
    <footer className="sk-footer">
      <div className="container sk-footer__inner">

        {/* Monogram */}
        <div className="sk-footer__brand">
          <span className="sk-footer__monogram type-mono text-amber">SK</span>
          <span className="sk-footer__name type-mono text-dim">
            Simon Kabu · {personalData.location}
          </span>
        </div>

        {/* Copyright */}
        <p className="sk-footer__copy type-mono text-dim">
          © {year}
        </p>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="sk-back-top"
          aria-label="Back to top"
          title="Back to top"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="19" x2="12" y2="5"/>
            <polyline points="5 12 12 5 19 12"/>
          </svg>
          <span className="type-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.08em' }}>Top</span>
        </button>

      </div>

      <style>{`
        .sk-footer {
          border-top: 1px solid var(--border);
          background: var(--bg-0);
          padding: 2rem 0;
        }

        .sk-footer__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .sk-footer__brand {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .sk-footer__monogram {
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          padding: 0.35rem 0.6rem;
          border: 1px solid var(--border);
          border-radius: 6px;
        }

        .sk-footer__name {
          font-size: 0.75rem;
          letter-spacing: 0.04em;
        }

        .sk-footer__copy {
          font-size: 0.75rem;
          letter-spacing: 0.04em;
        }

        .sk-back-top {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: none;
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 0.45rem 0.8rem;
          color: var(--text-2);
          cursor: pointer;
          transition: all var(--t-fast);
        }

        .sk-back-top:hover {
          border-color: var(--amber);
          color: var(--amber);
          background: var(--amber-dim);
        }

        @media (max-width: 480px) {
          .sk-footer__inner { justify-content: center; text-align: center; }
        }
      `}</style>
    </footer>
  );
};
