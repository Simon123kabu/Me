import React, { useRef, useEffect } from 'react';

/**
 * Amber cursor trail — canvas-based spring physics particles.
 * Disabled on touch devices and when prefers-reduced-motion is set.
 */
export const CursorTrail = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Skip on touch / reduced-motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none)').matches;
    if (prefersReduced || isTouch) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const PARTICLE_COUNT = 14;
    const AMBER = '232, 160, 69';

    // Mouse position
    let mouse = { x: -200, y: -200 };

    // Each particle has a position and velocity (spring physics)
    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      size: 3.5 - i * 0.18,
      delay: i * 2,
      targetX: -200,
      targetY: -200,
    }));

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let raf;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // First particle chases mouse
      particles[0].targetX = mouse.x;
      particles[0].targetY = mouse.y;

      particles.forEach((p, i) => {
        if (i === 0) {
          // Spring toward mouse
          const dx = p.targetX - p.x;
          const dy = p.targetY - p.y;
          p.vx += dx * 0.2;
          p.vy += dy * 0.2;
          p.vx *= 0.72;
          p.vy *= 0.72;
        } else {
          // Each particle springs toward the previous one
          const prev = particles[i - 1];
          const dx = prev.x - p.x;
          const dy = prev.y - p.y;
          p.vx += dx * 0.16;
          p.vy += dy * 0.16;
          p.vx *= 0.74;
          p.vy *= 0.74;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Opacity falls off toward tail
        const alpha = (1 - i / PARTICLE_COUNT) * 0.55;
        const size = Math.max(0.5, p.size);

        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${AMBER}, ${alpha})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9998,
      }}
    />
  );
};
