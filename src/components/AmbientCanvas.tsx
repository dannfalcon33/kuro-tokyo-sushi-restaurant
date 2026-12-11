import React, { useEffect, useRef } from 'react';

interface AmbientCanvasProps {
  accentColor: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  speed: number;
  kind: 'bokeh' | 'sesame';
  rotation: number;
  rotSpeed: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/**
 * Layer 1: Lightweight 2D HTML5 Canvas rendering ~80 slow-drifting
 * soft bokeh particles and toasted sesame motes.
 */
export const AmbientCanvas: React.FC<AmbientCanvasProps> = ({ accentColor }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetRgbRef = useRef<[number, number, number]>(hexToRgb(accentColor));

  useEffect(() => {
    targetRgbRef.current = hexToRgb(accentColor);
  }, [accentColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const currentRgb: [number, number, number] = [...targetRgbRef.current];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const PARTICLE_COUNT = 82;
    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, idx) => {
      const isSesame = idx % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isSesame ? 0.24 : 0.16),
        vy: -0.08 - Math.random() * (isSesame ? 0.22 : 0.18),
        radius: isSesame ? 1.4 + Math.random() * 1.6 : 2.2 + Math.random() * 9.5,
        alpha: isSesame ? 0.18 + Math.random() * 0.28 : 0.04 + Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
        speed: 0.004 + Math.random() * 0.008,
        kind: isSesame ? 'sesame' : 'bokeh',
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.01,
      };
    });

    const render = () => {
      // Smoothly interpolate tint RGB toward active dish accent
      const target = targetRgbRef.current;
      currentRgb[0] += (target[0] - currentRgb[0]) * 0.04;
      currentRgb[1] += (target[1] - currentRgb[1]) * 0.04;
      currentRgb[2] += (target[2] - currentRgb[2]) * 0.04;

      const r = Math.round(currentRgb[0]);
      const g = Math.round(currentRgb[1]);
      const b = Math.round(currentRgb[2]);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += p.speed;
        p.x += p.vx + Math.sin(p.phase) * 0.14;
        p.y += p.vy;
        p.rotation += p.rotSpeed;

        // Wrap around viewport edges cleanly
        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;

        const twinkle = 0.72 + Math.sin(p.phase * 1.4) * 0.28;
        const a = p.alpha * twinkle;

        if (p.kind === 'bokeh') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(255, 250, 240, ${(a * 0.45).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = `rgba(245, 232, 200, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.radius * 1.5, p.radius * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
      aria-hidden="true"
    />
  );
};
