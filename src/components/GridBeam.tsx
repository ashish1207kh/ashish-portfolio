'use client';

import React, { useEffect, useRef } from 'react';

export const GridBeam: React.FC<{ color?: string; className?: string }> = ({
  color = '#00E5FF',
  className = '',
}) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const grid = 48;
    const beams = Array.from({ length: 6 }, () => ({
      horiz: Math.random() > 0.5,
      pos: Math.floor(Math.random() * 20) * grid,
      prog: Math.random() * 1200,
      speed: 2.2 + Math.random() * 2,
    }));

    let raf = 0;
    const draw = () => {
      const w = (canvas.width = canvas.clientWidth);
      const h = (canvas.height = canvas.clientHeight);
      ctx.clearRect(0, 0, w, h);

      // Subtle grid
      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += grid) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += grid) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Animated light beams
      for (const b of beams) {
        b.prog += b.speed;
        if (b.prog > (b.horiz ? w : h) + 180) {
          b.prog = -140;
          b.pos = Math.floor(Math.random() * Math.max(1, (b.horiz ? h : w) / grid)) * grid;
        }
        const grad = b.horiz
          ? ctx.createLinearGradient(b.prog - 120, 0, b.prog, 0)
          : ctx.createLinearGradient(0, b.prog - 120, 0, b.prog);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, color);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        if (b.horiz) {
          ctx.moveTo(b.prog - 120, b.pos);
          ctx.lineTo(b.prog, b.pos);
        } else {
          ctx.moveTo(b.pos, b.prog - 120);
          ctx.lineTo(b.pos, b.prog);
        }
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [color]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
};
