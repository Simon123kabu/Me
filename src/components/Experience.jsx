import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const Experience = ({ experienceList, educationList }) => {
  const hasExp = experienceList && experienceList.length > 0;
  const hasEdu = educationList && educationList.length > 0;

  return (
    <section id="experience" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">

        <ScrollReveal animation="from-bottom">
          <div className="section-label">Background</div>
          <h2 className="type-h2" style={{ marginBottom: '0.75rem' }}>
            Where I've been
          </h2>
          <p style={{ color: 'var(--text-1)', fontSize: '0.97rem', maxWidth: '520px', marginBottom: '3.5rem' }}>
            Real-world backend shipped. Degree in progress. Here's the full picture.
          </p>
        </ScrollReveal>

        <div className="exp-columns">

          {/* ── Work Experience ── */}
          <ScrollReveal animation="from-left" delay="0.05s">
            <div className="exp-col">
              <div className="exp-col__heading">
                <span className="type-mono text-amber" style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Work Experience
                </span>
              </div>

              {hasExp ? (
                <div className="timeline">
                  {experienceList.map((exp, i) => (
                    <div key={i} className="timeline-item" style={{ position: 'relative', marginBottom: '2rem' }}>
                      <div className="timeline-dot" />
                      <div className="card" style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <h3 style={{ fontFamily: 'Chivo Mono, monospace', fontSize: '1rem', fontWeight: 700, color: 'var(--text-0)' }}>
                            {exp.role}
                          </h3>
                          <span className="type-mono text-dim" style={{ fontSize: '0.72rem' }}>{exp.period}</span>
                        </div>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-1)', marginBottom: '0.75rem', fontWeight: 500 }}>
                          {exp.company} · {exp.type} · {exp.location}
                        </p>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-1)', lineHeight: 1.7, marginBottom: exp.highlights ? '0.85rem' : 0 }}>
                          {exp.description}
                        </p>
                        {exp.highlights && (
                          <ul className="exp-highlights">
                            {exp.highlights.map((h, j) => (
                              <li key={j} className="exp-highlight-item">{h}</li>
                            ))}
                          </ul>
                        )}
                        {exp.url && (
                          <a
                            href={exp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-link exp-live-link"
                            aria-label="View live project"
                          >
                            View live project
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <line x1="7" y1="17" x2="17" y2="7"/>
                              <polyline points="7 7 17 7 17 17"/>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="exp-empty">
                  <p className="exp-empty__text">
                    Building independently right now. Check out my{' '}
                    <a href="#projects" className="btn btn-link" style={{ display: 'inline', fontSize: 'inherit', fontWeight: 600 }}>
                      projects
                    </a>{' '}
                    to see the work.
                  </p>
                  {/* Decorative inactive timeline */}
                  <div className="exp-empty__timeline">
                    <div className="exp-empty__node">
                      <span className="exp-empty__node-dot" />
                      <span className="type-mono text-dim" style={{ fontSize: '0.78rem' }}>Next role — open to offers</span>
                    </div>
                    <div className="exp-empty__node">
                      <span className="exp-empty__node-dot exp-empty__node-dot--active" />
                      <span className="type-mono" style={{ fontSize: '0.78rem', color: 'var(--amber)' }}>Now — Building solo projects</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* ── Education ── */}
          <ScrollReveal animation="from-right" delay="0.1s">
            <div className="exp-col">
              <div className="exp-col__heading">
                <span className="type-mono text-jade" style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Education
                </span>
              </div>

              {hasEdu ? (
                <div className="timeline">
                  {educationList.map((edu, i) => (
                    <div key={i} className="timeline-item" style={{ position: 'relative', marginBottom: '2rem' }}>
                      <div className="timeline-dot" style={{ background: 'var(--jade)', boxShadow: '0 0 12px var(--jade-dim)' }} />
                      <div className="card" style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <h3 style={{ fontFamily: 'Chivo Mono, monospace', fontSize: '1rem', fontWeight: 700, color: 'var(--text-0)' }}>
                            {edu.degree}
                          </h3>
                          <span className="type-mono text-dim" style={{ fontSize: '0.72rem' }}>{edu.period}</span>
                        </div>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-1)', marginBottom: '0.75rem', fontWeight: 500 }}>
                          {edu.institution}
                        </p>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-1)', lineHeight: 1.7 }}>
                          {edu.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="exp-empty">
                  <p className="exp-empty__text">
                    Self-taught and community-driven — reach out via{' '}
                    <a href="https://www.linkedin.com/in/simon-kabu-8a9aa1384" target="_blank" rel="noopener noreferrer" className="btn btn-link" style={{ display: 'inline', fontSize: 'inherit', fontWeight: 600 }}>
                      LinkedIn
                    </a>{' '}
                    for the full story.
                  </p>
                </div>
              )}
            </div>
          </ScrollReveal>

        </div>
      </div>

      <style>{`
        .exp-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
        }

        .exp-col__heading {
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border);
        }

        .timeline {
          position: relative;
          padding-left: 2rem;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 4px;
          top: 8px;
          bottom: 0;
          width: 1px;
          background: linear-gradient(to bottom, var(--amber), transparent);
          opacity: 0.35;
        }

        .timeline-item {
          position: relative;
        }

        .timeline-dot {
          position: absolute;
          left: -1.75rem;
          top: 6px;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--amber);
          box-shadow: 0 0 10px var(--amber-glow);
          border: 2px solid var(--bg-0);
        }

        /* Highlights bullet list */
        .exp-highlights {
          list-style: none;
          padding: 0;
          margin: 0 0 0.9rem 0;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .exp-highlight-item {
          font-size: 0.82rem;
          color: var(--text-1);
          line-height: 1.55;
          padding-left: 1.1rem;
          position: relative;
        }

        .exp-highlight-item::before {
          content: '▸';
          position: absolute;
          left: 0;
          color: var(--amber);
          font-size: 0.7rem;
          top: 1px;
        }

        .exp-live-link {
          font-size: 0.8rem;
          font-weight: 600;
          margin-top: 0.5rem;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        /* Empty state */
        .exp-empty__text {
          font-size: 0.95rem;
          color: var(--text-1);
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .exp-empty__timeline {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding-left: 1.5rem;
          border-left: 1px solid var(--border);
        }

        .exp-empty__node {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          position: relative;
        }

        .exp-empty__node-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--border);
          border: 1px solid var(--text-2);
          flex-shrink: 0;
          position: absolute;
          left: -1.88rem;
        }

        .exp-empty__node-dot--active {
          background: var(--amber);
          border-color: var(--amber);
          box-shadow: 0 0 8px var(--amber-glow);
          animation: pulse 2.2s ease-in-out infinite;
        }

        @media (max-width: 768px) {
          .exp-columns {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
};
