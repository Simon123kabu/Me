import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const Projects = ({ projects }) => {
  const featured = projects.find(p => p.featured);
  const secondary = projects.filter(p => !p.featured || p.id !== featured?.id);

  // Number format: 01, 02, 03
  const fmt = (n) => String(n + 1).padStart(2, '0');

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">

        <ScrollReveal animation="from-bottom">
          <div className="section-label">Projects</div>
          <h2 className="type-h2" style={{ marginBottom: '3.5rem' }}>
            Things I've built
          </h2>
        </ScrollReveal>

        {/* ── Featured project — wide editorial card ── */}
        {featured && (
          <ScrollReveal animation="from-left" style={{ marginBottom: '2rem' }}>
            <a
              href={featured.demoUrl || featured.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-featured"
              aria-label={`${featured.title} — view live demo`}
            >
              <div className="project-featured__image-wrap">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="project-featured__img"
                  loading="lazy"
                />
                <div className="project-featured__img-overlay" aria-hidden="true" />
              </div>

              <div className="project-featured__body">
                <div className="project-num type-mono text-amber">{fmt(0)}</div>
                <div className="project-category type-mono text-dim" style={{ marginBottom: '0.5rem' }}>
                  {featured.category}
                </div>
                <h3 className="project-title">{featured.title}</h3>
                <p className="project-desc">{featured.description}</p>

                <div className="project-tags" style={{ marginBottom: '1.5rem' }}>
                  {featured.techStack.map(t => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>

                <div className="project-links">
                  {featured.demoUrl && (
                    <span className="project-link-pill project-link-pill--primary">
                      Live demo
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="7" y1="17" x2="17" y2="7"/>
                        <polyline points="7 7 17 7 17 17"/>
                      </svg>
                    </span>
                  )}
                  {featured.github && (
                    <span className="project-link-pill">
                      GitHub
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                      </svg>
                    </span>
                  )}
                </div>
              </div>
            </a>
          </ScrollReveal>
        )}

        {/* ── Secondary projects — 2-column grid ── */}
        <div className="project-grid">
          {secondary.map((project, i) => (
            <ScrollReveal
              key={project.id}
              animation="from-bottom"
              delay={`${i * 0.12}s`}
            >
              <div className="project-card card">
                <div className="project-card__img-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-card__img"
                    loading="lazy"
                  />
                </div>

                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span className="project-num type-mono text-amber">{fmt(i + 1)}</span>
                    <span className="type-mono text-dim">{project.category}</span>
                  </div>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">{project.description}</p>

                  <div className="project-tags">
                    {project.techStack.map(t => (
                      <span key={t} className="tech-tag">{t}</span>
                    ))}
                  </div>

                  <div className="project-card__links">
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer"
                        className="project-link-pill project-link-pill--primary"
                        onClick={e => e.stopPropagation()}
                        aria-label={`${project.title} live demo`}
                      >
                        Live demo
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                          <line x1="7" y1="17" x2="17" y2="7"/>
                          <polyline points="7 7 17 7 17 17"/>
                        </svg>
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer"
                        className="project-link-pill"
                        onClick={e => e.stopPropagation()}
                        aria-label={`${project.title} source code`}
                      >
                        Code
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      <style>{`
        /* ── Featured card ── */
        .project-featured {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          min-height: 400px;
          border-radius: var(--r-lg);
          overflow: hidden;
          border: 1px solid var(--border);
          background: var(--bg-1);
          cursor: pointer;
          text-decoration: none;
          color: inherit;
          transition: border-color var(--t-normal), box-shadow var(--t-normal);
          position: relative;
        }

        .project-featured:hover {
          border-color: var(--border-hover);
          box-shadow: var(--shadow-md), var(--shadow-amber);
        }

        .project-featured__image-wrap {
          position: relative;
          overflow: hidden;
        }

        .project-featured__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 0.5s ease;
          filter: grayscale(20%) brightness(0.85);
        }

        .project-featured:hover .project-featured__img {
          transform: scale(1.04);
          filter: grayscale(0%) brightness(0.95);
        }

        .project-featured__img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, transparent 60%, var(--bg-1));
        }

        .project-featured__body {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        /* ── Shared project elements ── */
        .project-num {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          margin-bottom: 0.25rem;
          display: block;
        }

        .project-title {
          font-family: 'Chivo Mono', monospace;
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: 0.75rem;
          color: var(--text-0);
        }

        .project-desc {
          font-size: 0.93rem;
          color: var(--text-1);
          line-height: 1.7;
          margin-bottom: 1.25rem;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .project-links {
          display: flex;
          gap: 0.6rem;
          flex-wrap: wrap;
        }

        .project-link-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-family: 'Chivo Mono', monospace;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          padding: 0.4rem 0.85rem;
          border-radius: var(--r-sm);
          border: 1px solid var(--border);
          color: var(--text-1);
          transition: all var(--t-fast);
          text-decoration: none;
        }

        .project-link-pill:hover {
          border-color: var(--border-hover);
          color: var(--text-0);
          background: var(--bg-2);
        }

        .project-link-pill--primary {
          background: var(--amber);
          border-color: var(--amber);
          color: var(--bg-0);
          font-weight: 700;
        }

        .project-link-pill--primary:hover {
          filter: brightness(1.1);
          color: var(--bg-0);
          box-shadow: 0 4px 14px var(--amber-glow);
        }

        /* ── Secondary grid ── */
        .project-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .project-card {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .project-card__img-wrap {
          height: 180px;
          overflow: hidden;
          position: relative;
        }

        .project-card__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease, filter 0.4s ease;
          filter: grayscale(25%) brightness(0.85);
        }

        .project-card:hover .project-card__img {
          transform: scale(1.05);
          filter: grayscale(0%) brightness(1);
        }

        .project-card__body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 0.75rem;
        }

        .project-card__meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .project-card__title {
          font-family: 'Chivo Mono', monospace;
          font-size: 1.15rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--text-0);
        }

        .project-card__desc {
          font-size: 0.88rem;
          color: var(--text-1);
          line-height: 1.65;
          flex: 1;
        }

        .project-card__links {
          display: flex;
          gap: 0.5rem;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border);
          flex-wrap: wrap;
        }

        @media (max-width: 900px) {
          .project-featured {
            grid-template-columns: 1fr;
          }
          .project-featured__img-overlay {
            background: linear-gradient(to bottom, transparent 60%, var(--bg-1));
          }
          .project-featured__image-wrap { height: 240px; }
        }

        @media (max-width: 640px) {
          .project-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};
