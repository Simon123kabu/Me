import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const Skills = ({ skillGroups }) => {
  const allSkills = skillGroups.flatMap(g => g.items.map(s => s.name));
  // Duplicate for seamless loop
  const tickerItems = [...allSkills, ...allSkills];

  const groups = [
    { label: 'Frontend',       color: 'var(--amber)', group: skillGroups[0] },
    { label: 'Backend & APIs', color: 'var(--jade)',  group: skillGroups[1] },
    { label: 'Toolchain',      color: 'var(--text-1)', group: skillGroups[2] },
  ];

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">

        <ScrollReveal animation="from-bottom">
          <div className="section-label">Stack</div>
          <h2 className="type-h2" style={{ marginBottom: '1rem' }}>
            What I build with
          </h2>
          <p style={{ color: 'var(--text-1)', fontSize: '0.97rem', maxWidth: '520px', marginBottom: '3.5rem' }}>
            The languages, frameworks, and tools I reach for when building from API to interface.
          </p>
        </ScrollReveal>

        {/* ── Tech ticker marquee ── */}
        <ScrollReveal animation="from-bottom" delay="0.1s" style={{ marginBottom: '3.5rem' }}>
          <div className="marquee-outer" aria-hidden="true" title="Tech stack ticker">
            <div className="marquee-track">
              {tickerItems.map((name, i) => (
                <span key={i} className="ticker-item">
                  <span className="ticker-dot" />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* ── Grouped tag clouds ── */}
        <div className="skills-groups">
          {groups.map(({ label, color, group }, gi) => (
            group && (
              <ScrollReveal key={label} animation="from-bottom" delay={`${gi * 0.1}s`}>
                <div className="skills-group">
                  <div className="skills-group__label" style={{ '--group-color': color }}>
                    {label}
                  </div>
                  <div className="skills-group__tags">
                    {group.items.map((skill, si) => (
                      <span
                        key={skill.name}
                        className="skills-tag"
                        style={{
                          '--tag-color': color,
                          animationDelay: `${si * 60}ms`,
                        }}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )
          ))}
        </div>

      </div>

      <style>{`
        /* ── Ticker ── */
        .ticker-item {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          font-family: 'Chivo Mono', monospace;
          font-size: 0.85rem;
          font-weight: 400;
          letter-spacing: 0.04em;
          color: var(--text-2);
          white-space: nowrap;
          transition: color var(--t-fast);
        }

        .ticker-item:hover {
          color: var(--amber);
        }

        .ticker-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--amber);
          opacity: 0.4;
          flex-shrink: 0;
        }

        /* ── Groups ── */
        .skills-groups {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .skills-group {
          display: grid;
          grid-template-columns: 160px 1fr;
          gap: 1.5rem;
          align-items: flex-start;
          padding: 1.5rem;
          border-top: 1px solid var(--border);
        }

        .skills-group__label {
          font-family: 'Chivo Mono', monospace;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--group-color, var(--text-1));
          padding-top: 0.2rem;
        }

        .skills-group__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .skills-tag {
          display: inline-flex;
          font-family: 'Instrument Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 500;
          padding: 0.4rem 0.9rem;
          border-radius: var(--r-sm);
          background: var(--bg-1);
          border: 1px solid var(--border);
          color: var(--text-1);
          transition: all var(--t-fast);
          cursor: default;
        }

        .skills-tag:hover {
          color: var(--tag-color, var(--amber));
          border-color: var(--tag-color, var(--amber));
          background: var(--bg-2);
        }

        @media (max-width: 640px) {
          .skills-group {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
        }
      `}</style>
    </section>
  );
};
