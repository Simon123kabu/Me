import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaXTwitter } from 'react-icons/fa6';
import { ScrollReveal } from './ScrollReveal';

const platformConfig = {
  github: {
    Icon: FaGithub,
    darkAccent:  '#e2e8f0',   // near-white — sharp on dark cards
    lightAccent: '#24292f',   // GitHub's own dark grey — readable on light cards
    cta: 'View repos',
  },
  linkedin: {
    Icon: FaLinkedin,
    darkAccent:  '#0a66c2',
    lightAccent: '#0a66c2',   // LinkedIn blue works in both modes
    cta: 'Connect',
  },
  x: {
    Icon: FaXTwitter,
    darkAccent:  '#e7e9ea',   // near-white — sharp on dark cards
    lightAccent: '#14171a',   // X's near-black — readable on light cards
    cta: 'Follow me',
  },
  email: {
    Icon: FaEnvelope,
    darkAccent:  '#e8a045',
    lightAccent: '#b86e10',   // deeper amber for light background readability
    cta: 'Send email',
  },
};

/** Watches the <html data-theme="…"> attribute and returns the current theme string. */
function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'dark'
  );

  useEffect(() => {
    const el = document.documentElement;
    const observer = new MutationObserver(() => {
      setTheme(el.getAttribute('data-theme') || 'dark');
    });
    observer.observe(el, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return theme;
}

const AccountCard = ({ account, theme }) => {
  const config = platformConfig[account.id] || {};
  const Icon   = config.Icon || FaEnvelope;
  const accent = theme === 'light'
    ? (config.lightAccent || config.darkAccent || 'var(--amber)')
    : (config.darkAccent  || 'var(--amber)');

  return (
    <div className="account-card card-ruled" style={{ '--card-accent': accent }}>
      <div className="account-card__icon-wrap">
        <Icon size={28} className="account-card__icon" />
      </div>

      <div className="account-card__body">
        <div className="account-card__header">
          <h3 className="account-card__platform">{account.platform}</h3>
          <span className="account-card__badge type-mono">{account.badge}</span>
        </div>
        <p className="account-card__username type-mono text-dim">{account.username}</p>
        <p className="account-card__desc">{account.description}</p>

        <a
          href={account.url}
          target={account.url.startsWith('mailto') ? undefined : '_blank'}
          rel="noopener noreferrer"
          className="account-card__cta btn btn-link"
          aria-label={`${config.cta} — ${account.platform}`}
        >
          {config.cta}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export const SocialAccounts = ({ accounts }) => {
  const theme = useTheme();

  return (
    <section id="accounts" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">

        <ScrollReveal animation="from-bottom">
          <div className="section-label">Find me</div>
          <h2 className="type-h2" style={{ marginBottom: '0.75rem' }}>
            Online & reachable
          </h2>
          <p style={{ color: 'var(--text-1)', fontSize: '0.97rem', maxWidth: '480px', marginBottom: '3rem' }}>
            The best places to see my code, check my professional background, or get in touch directly.
          </p>
        </ScrollReveal>

        <div className="accounts-grid">
          {accounts.map((account, i) => (
            <ScrollReveal key={account.id} animation="from-bottom" delay={`${i * 0.1}s`}>
              <AccountCard account={account} theme={theme} />
            </ScrollReveal>
          ))}
        </div>

      </div>

      <style>{`
        .accounts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.25rem;
        }

        .account-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          position: relative;
          overflow: hidden;
          transition: all var(--t-normal);
        }

        .account-card::after {
          content: '';
          position: absolute;
          top: -20%;
          right: -20%;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: radial-gradient(circle, var(--card-accent), transparent 65%);
          opacity: 0.06;
          pointer-events: none;
          transition: opacity var(--t-normal);
        }

        .account-card:hover::after {
          opacity: 0.12;
        }

        .account-card__icon-wrap {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--card-accent);
          transition: transform var(--t-spring), color var(--t-fast);
        }

        .account-card:hover .account-card__icon-wrap {
          transform: rotate(-8deg) scale(1.15);
        }

        .account-card__body {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          flex: 1;
        }

        .account-card__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .account-card__platform {
          font-family: 'Chivo Mono', monospace;
          font-size: 1.05rem;
          font-weight: 700;
          letter-spacing: -0.01em;
          color: var(--text-0);
        }

        .account-card__badge {
          font-size: 0.68rem;
          letter-spacing: 0.06em;
          color: var(--card-accent);
          padding: 0.2rem 0.55rem;
          border-radius: var(--r-sm);
          border: 1px solid currentColor;
          opacity: 0.8;
        }

        .account-card__username {
          font-size: 0.72rem;
          margin-bottom: 0.25rem;
        }

        .account-card__desc {
          font-size: 0.9rem;
          color: var(--text-1);
          line-height: 1.6;
          flex: 1;
          margin-bottom: 0.5rem;
        }

        .account-card__cta {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--card-accent);
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          margin-top: auto;
        }

        .account-card__cta::after {
          background: var(--card-accent) !important;
        }

        @media (max-width: 860px) {
          .accounts-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 520px) {
          .accounts-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};
