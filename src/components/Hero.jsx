import React, { useEffect, useRef } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaXTwitter } from 'react-icons/fa6';

export const Hero = ({ personalData, stats, showToast }) => {
  const nameRef = useRef(null);
  const contentRef = useRef(null);

  // Staggered entrance on first load
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const items = contentRef.current?.querySelectorAll('[data-reveal]');
    if (!items || prefersReduced) {
      items?.forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
      return;
    }

    // Start invisible
    items.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });

    // Stagger reveal
    items.forEach((el) => {
      const delay = parseInt(el.dataset.reveal || '0', 10);
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }, delay);
    });
  }, []);

  // Character reveal for "Kabu"
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const chars = nameRef.current?.querySelectorAll('.hero-char');
    if (!chars) return;

    chars.forEach((char, i) => {
      char.style.transform = 'translateY(100%)';
      char.style.display = 'inline-block';
      char.style.transition = `transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
      setTimeout(() => {
        char.style.transform = 'translateY(0)';
      }, 200 + i * 55);
    });
  }, []);

  const socials = [
    { href: 'https://github.com/Simon123kabu',                        Icon: FaGithub,    label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/simon-kabu-8a9aa1384',       Icon: FaLinkedin,  label: 'LinkedIn' },
    { href: 'https://x.com/mrnopeace',                                Icon: FaXTwitter,  label: 'X (Twitter)' },
    { href: 'mailto:kabusimon123@gmail.com',                           Icon: FaEnvelope,  label: 'Email' },
  ];

  const kabuChars = 'Kabu'.split('');

  return (
    <section id="about" className="hero-section">
      <div className="container">
        <div className="hero-layout" ref={contentRef}>

          {/* ── Left content column ── */}
          <div className="hero-content">

            {/* Role eyebrow */}
            <div className="hero-role" data-reveal="80">
              <span className="type-mono text-amber">Frontend &amp; Backend Engineer</span>
              <span className="hero-role-dot" aria-hidden="true" />
              <span className="type-mono text-dim">{personalData.location}</span>
            </div>

            {/* Name — oversized display heading */}
            <h1 className="hero-name" aria-label={personalData.name}>
              <span className="hero-name__first" data-reveal="140">
                Simon
              </span>
              {/* "Kabu" with char-by-char reveal */}
              <span className="hero-name__last" ref={nameRef} aria-hidden="true">
                {kabuChars.map((char, i) => (
                  <span key={i} className="hero-char-wrapper">
                    <span className="hero-char text-amber">{char}</span>
                  </span>
                ))}
              </span>
            </h1>

            {/* Tagline */}
            <p className="hero-tagline" data-reveal="380">
              {personalData.tagline}
            </p>

            {/* Bio — one sentence */}
            <p className="hero-bio" data-reveal="440">
              {personalData.bio}
            </p>

            {/* Stats strip */}
            <div className="hero-stats" data-reveal="520">
              {stats.map((s, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span className="hero-stats__divider" aria-hidden="true" />}
                  <div className="hero-stat">
                    <span className="hero-stat__value type-display" style={{ fontSize: '1.6rem' }}>
                      {s.value}
                    </span>
                    <span className="hero-stat__label type-mono text-muted">
                      {s.label}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>

            {/* CTAs */}
            <div className="hero-ctas" data-reveal="600">
              <a href="#projects" className="btn btn-amber hero-cta-main">
                View my work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
              <button
                className="btn btn-ghost"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('Resume download — update resumeUrl in portfolioData.js');
                }}
              >
                Resume
              </button>
            </div>

            {/* Social links */}
            <div className="hero-socials" data-reveal="680">
              {socials.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>



        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: 9rem;
          padding-bottom: 5rem;
          position: relative;
          overflow: hidden;
        }

        /* Ambient glow behind content */
        .hero-section::before {
          content: '';
          position: absolute;
          top: -10%;
          left: -5%;
          width: 55%;
          height: 70%;
          background: radial-gradient(ellipse at 30% 40%, var(--amber-glow), transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        .hero-layout {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: flex-start;
        }

        .hero-content {
          max-width: 680px;
        }

        /* Role eyebrow */
        .hero-role {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }
        .hero-role-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--border);
          flex-shrink: 0;
        }

        /* Name */
        .hero-name {
          font-family: 'Chivo Mono', monospace;
          font-weight: 700;
          font-size: clamp(3.8rem, 9vw, 7rem);
          letter-spacing: -0.04em;
          line-height: 1.0;
          margin-bottom: 1.5rem;
          display: block;
        }

        .hero-name__first {
          display: block;
          color: var(--text-0);
        }

        .hero-name__last {
          display: block;
        }

        .hero-char-wrapper {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
        }

        .hero-char {
          display: inline-block;
          color: var(--amber);
        }

        /* Tagline */
        .hero-tagline {
          font-size: 1.15rem;
          font-weight: 500;
          color: var(--text-0);
          line-height: 1.65;
          margin-bottom: 0.85rem;
          max-width: 580px;
        }

        .hero-bio {
          font-size: 0.97rem;
          color: var(--text-1);
          line-height: 1.75;
          margin-bottom: 2rem;
          max-width: 560px;
        }

        /* Stats strip */
        .hero-stats {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 2.25rem;
          padding: 1.25rem 1.5rem;
          background: var(--bg-1);
          border: 1px solid var(--border);
          border-radius: var(--r-md);
          width: fit-content;
        }

        .hero-stats__divider {
          width: 1px;
          height: 2rem;
          background: var(--border);
          flex-shrink: 0;
        }

        .hero-stat {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          text-align: center;
        }

        .hero-stat__value {
          font-family: 'Chivo Mono', monospace;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-0);
          line-height: 1.1;
        }

        .hero-stat__label {
          font-size: 0.7rem;
          color: var(--text-2);
          white-space: nowrap;
        }

        /* CTAs */
        .hero-ctas {
          display: flex;
          gap: 0.85rem;
          flex-wrap: wrap;
          margin-bottom: 1.75rem;
        }

        .hero-cta-main {
          font-size: 0.95rem;
        }

        /* Social links */
        .hero-socials {
          display: flex;
          gap: 0.6rem;
        }

        .hero-social-link {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border);
          border-radius: var(--r-md);
          color: var(--text-1);
          transition: all var(--t-fast);
        }

        .hero-social-link:hover {
          border-color: var(--amber);
          color: var(--amber);
          background: var(--amber-dim);
          transform: translateY(-2px);
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .hero-status-dot { animation: none; }
        }

        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 var(--jade); opacity: 1; }
          50%       { box-shadow: 0 0 0 5px transparent; opacity: 0.7; }
        }

        @media (max-width: 480px) {
          .hero-section { padding-top: 7rem; }
          .hero-stats {
            flex-wrap: wrap;
            gap: 1rem 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};
