import React, { useEffect, useRef } from 'react';

/**
 * ScrollReveal — IntersectionObserver-based reveal wrapper.
 *
 * Props:
 *   animation: 'from-bottom' | 'from-left' | 'from-right' | 'scale-in' (default: 'from-bottom')
 *   delay: CSS delay string e.g. '0.1s' (default: '0s')
 *   threshold: 0-1 (default: 0.15)
 *   as: element tag (default: 'div')
 */
export const ScrollReveal = ({
  children,
  animation = 'from-bottom',
  delay = '0s',
  threshold = 0.15,
  as: Tag = 'div',
  style = {},
  className = '',
  ...rest
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Prefers-reduced-motion: skip animation, show immediately
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('visible');
            observer.unobserve(el);
          }
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${animation} ${className}`}
      style={{ transitionDelay: delay, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/**
 * MaskReveal — text slides up from behind a mask.
 * Wraps children in an overflow:hidden mask-wrapper.
 */
export const MaskReveal = ({ children, delay = '0s', className = '', style = {} }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.classList.add('visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('visible');
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span className="mask-wrapper" style={style}>
      <span
        ref={ref}
        className={`mask-inner ${className}`}
        style={{ transitionDelay: delay }}
      >
        {children}
      </span>
    </span>
  );
};

/**
 * CharStagger — splits text into individual characters for staggered reveal.
 * Each character slides up from below.
 */
export const CharStagger = ({ text, baseDelay = 0, delayStep = 40, className = '', style = {} }) => {
  const chars = text.split('');
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      container.querySelectorAll('.char-inner').forEach(el => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            container.querySelectorAll('.char-inner').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * delayStep);
            });
            observer.unobserve(container);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [delayStep]);

  return (
    <span ref={containerRef} className={className} style={{ display: 'inline', ...style }}
      aria-label={text}
    >
      {chars.map((char, i) => (
        <span key={i} className="char" aria-hidden="true">
          <span
            className="char-inner"
            style={{ transitionDelay: `${baseDelay + i * delayStep}ms` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      ))}
    </span>
  );
};
