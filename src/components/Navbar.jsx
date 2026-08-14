import React, { useState, useEffect } from 'react';

export const Navbar = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'About',      href: '#about' },
    { name: 'Projects',   href: '#projects' },
    { name: 'Skills',     href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact',    href: '#contact' },
  ];

  return (
    <>
      <header
        className={`sk-nav${scrolled ? ' sk-nav--scrolled' : ''}`}
        role="banner"
      >
        <div className="container sk-nav__inner">

          {/* Monogram mark */}
          <a href="#" className="sk-monogram" aria-label="Simon Kabu — home">
            <span className="sk-monogram__text">SK</span>
          </a>

          {/* Desktop nav */}
          <nav className="sk-nav__links" aria-label="Primary navigation">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="sk-nav__link">
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop controls */}
          <div className="sk-nav__controls">
            <button
              onClick={toggleTheme}
              className="sk-theme-toggle"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              <span className="sk-theme-toggle__icon" aria-hidden="true">
                {theme === 'dark' ? (
                  /* Sun */
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5"/>
                    <line x1="12" y1="1" x2="12" y2="3"/>
                    <line x1="12" y1="21" x2="12" y2="23"/>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                    <line x1="1" y1="12" x2="3" y2="12"/>
                    <line x1="21" y1="12" x2="23" y2="12"/>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                  </svg>
                ) : (
                  /* Moon */
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                )}
              </span>
            </button>

            <a href="#contact" className="btn btn-amber sk-hire-btn">
              Hire me
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7"/>
                <polyline points="7 7 17 7 17 17"/>
              </svg>
            </a>
          </div>

          {/* Mobile controls */}
          <div className="sk-nav__mobile-controls">
            <button
              onClick={toggleTheme}
              className="sk-theme-toggle"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"/>
                  <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                  <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="sk-hamburger"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/>
                </svg>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="sk-mobile-menu" role="dialog" aria-label="Navigation menu">
          <nav>
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="sk-mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-amber"
              style={{ marginTop: '0.5rem', justifyContent: 'center' }}
              onClick={() => setMobileOpen(false)}
            >
              Hire me
            </a>
          </nav>
        </div>
      )}

      <style>{`
        /* ---- Navbar base ---- */
        .sk-nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          padding: 1.25rem 0;
          transition: background 0.35s ease, padding 0.3s ease, border-bottom 0.3s ease;
          border-bottom: 1px solid transparent;
        }
        .sk-nav--scrolled {
          background: var(--bg-0);
          border-bottom: 1px solid var(--border);
          padding: 0.85rem 0;
          box-shadow: var(--shadow-sm);
        }
        .sk-nav__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }

        /* ---- Monogram ---- */
        .sk-monogram {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: 1px solid var(--border);
          border-radius: 8px;
          text-decoration: none;
          transition: border-color var(--t-fast), background var(--t-fast);
          flex-shrink: 0;
        }
        .sk-monogram:hover {
          border-color: var(--amber);
          background: var(--amber-dim);
        }
        .sk-monogram__text {
          font-family: 'Chivo Mono', monospace;
          font-weight: 700;
          font-size: 0.82rem;
          letter-spacing: 0.05em;
          color: var(--amber);
        }

        /* ---- Desktop nav links ---- */
        .sk-nav__links {
          display: flex;
          gap: 2rem;
        }
        .sk-nav__link {
          font-family: 'Chivo Mono', monospace;
          font-size: 0.78rem;
          font-weight: 400;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--text-1);
          text-decoration: none;
          padding-bottom: 2px;
          position: relative;
          transition: color var(--t-fast);
        }
        .sk-nav__link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 0; height: 1px;
          background: var(--amber);
          transition: width var(--t-normal);
        }
        .sk-nav__link:hover {
          color: var(--text-0);
        }
        .sk-nav__link:hover::after {
          width: 100%;
        }

        /* ---- Controls ---- */
        .sk-nav__controls {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }
        .sk-theme-toggle {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 8px;
          color: var(--text-1);
          cursor: pointer;
          transition: all var(--t-fast);
        }
        .sk-theme-toggle:hover {
          border-color: var(--border-hover);
          color: var(--amber);
          background: var(--amber-dim);
        }
        .sk-hire-btn {
          font-size: 0.82rem;
          padding: 0.55rem 1.1rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        /* ---- Mobile ---- */
        .sk-nav__mobile-controls {
          display: none;
          align-items: center;
          gap: 0.6rem;
        }
        .sk-hamburger {
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 0.4rem;
          color: var(--text-1);
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: all var(--t-fast);
        }
        .sk-hamburger:hover {
          border-color: var(--amber);
          color: var(--amber);
        }
        .sk-mobile-menu {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: var(--bg-0);
          z-index: 999;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 3rem 2rem;
          animation: mobileIn 0.28s cubic-bezier(0.4, 0, 0.2, 1);
        }
        @keyframes mobileIn {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: none; }
        }
        .sk-mobile-link {
          display: block;
          font-family: 'Chivo Mono', monospace;
          font-size: 1.6rem;
          font-weight: 700;
          letter-spacing: -0.03em;
          color: var(--text-1);
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--border);
          transition: color var(--t-fast);
        }
        .sk-mobile-link:hover { color: var(--amber); }

        @media (max-width: 860px) {
          .sk-nav__links, .sk-nav__controls { display: none; }
          .sk-nav__mobile-controls { display: flex; }
        }
      `}</style>
    </>
  );
};
