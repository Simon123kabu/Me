import React, { useState } from 'react';
import { ScrollReveal } from './ScrollReveal';

export const Contact = ({ personalData, showToast }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      showToast('Message sent — I\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 900);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    showToast(`Copied ${personalData.email}`);
  };

  return (
    <section id="contact" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">

        <ScrollReveal animation="from-bottom">
          <div className="section-label">Contact</div>
        </ScrollReveal>

        {/* Email as heading — the dominant element */}
        <ScrollReveal animation="from-bottom" delay="0.05s" style={{ marginBottom: '4rem' }}>
          <div className="contact-email-heading">
            <span className="contact-email-label type-mono text-dim">Get in touch</span>
            <button
              onClick={handleCopyEmail}
              className="contact-email-addr"
              aria-label="Copy email address"
              title="Click to copy"
            >
              <span className="contact-email-addr__text">
                {personalData.email}
              </span>
              <span className="contact-email-addr__icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
              </span>
            </button>
            <p className="contact-context type-mono text-dim">
              {personalData.location} · Open to full-stack roles
            </p>
          </div>
        </ScrollReveal>

        {/* Form */}
        <ScrollReveal animation="from-bottom" delay="0.1s">
          <div className="contact-form-wrap">
            <div className="contact-form-header">
              <h3 style={{ fontFamily: 'Chivo Mono, monospace', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-0)' }}>
                Send a message
              </h3>
              <p style={{ color: 'var(--text-1)', fontSize: '0.9rem' }}>
                I reply within 48 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="contact-form-row">
                <div className="field">
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Job opportunity / Collaboration / Just saying hi"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me what you're working on, or what you're looking for..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-form-footer">
                <button
                  type="submit"
                  className="btn btn-amber contact-submit"
                  disabled={sending}
                  aria-live="polite"
                >
                  {sending ? (
                    <>
                      <span className="contact-spinner" aria-hidden="true" />
                      Sending...
                    </>
                  ) : submitted ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Sent!
                    </>
                  ) : (
                    <>
                      Send message
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </ScrollReveal>

      </div>

      <style>{`
        /* Email heading */
        .contact-email-heading {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .contact-email-label {
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .contact-email-addr {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          text-align: left;
          font-family: 'Chivo Mono', monospace;
          font-size: clamp(1.4rem, 3vw, 2.2rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--text-0);
          transition: color var(--t-fast);
          line-height: 1.2;
        }

        .contact-email-addr:hover {
          color: var(--amber);
        }

        .contact-email-addr__icon {
          opacity: 0;
          transform: translateY(4px);
          transition: opacity var(--t-fast), transform var(--t-fast);
          color: var(--amber);
          flex-shrink: 0;
        }

        .contact-email-addr:hover .contact-email-addr__icon {
          opacity: 1;
          transform: translateY(0);
        }

        .contact-context {
          font-size: 0.78rem;
          letter-spacing: 0.04em;
          margin-top: 0.25rem;
        }

        /* Form wrapper */
        .contact-form-wrap {
          max-width: 680px;
          background: var(--bg-1);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          overflow: hidden;
        }

        .contact-form-header {
          padding: 1.5rem 2rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .contact-form {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .contact-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }

        .contact-form-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding-top: 0.5rem;
          border-top: 1px solid var(--border);
        }

        .contact-submit {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
        }

        .contact-submit:disabled {
          opacity: 0.7;
          cursor: wait;
        }

        .contact-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(0,0,0,0.3);
          border-top-color: var(--bg-0);
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          display: inline-block;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 580px) {
          .contact-form-row { grid-template-columns: 1fr; }
          .contact-form { padding: 1.5rem; }
          .contact-form-header { padding: 1.25rem 1.5rem; }
          .contact-email-addr { font-size: 1.2rem; word-break: break-all; }
        }
      `}</style>
    </section>
  );
};
