import { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 38;
const COLOR_1 = [139, 92, 246];
const COLOR_2 = [34, 211, 238];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function makeParticle(w, h) {
  return {
    x: rand(0, w),
    y: rand(h * 0.3, h),
    r: rand(0.8, 2.2),
    vx: rand(-0.1, 0.1),
    vy: rand(-0.2, -0.07),
    alpha: rand(0.15, 0.5),
    life: 0,
    maxLife: rand(200, 450),
    color: Math.random() > 0.5 ? COLOR_1 : COLOR_2,
  };
}

export default function MouseBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const isTouch  = window.matchMedia('(hover: none)').matches;
    const reduced  = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w = window.innerWidth;
    let h = window.innerHeight;
    canvas.width  = w;
    canvas.height = h;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width  = w;
      canvas.height = h;
    };
    window.addEventListener('resize', resize, { passive: true });

    const mouse = { x: -999, y: -999 };
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener('mousemove', onMove, { passive: true });

    const particles = Array.from({ length: PARTICLE_COUNT }, () => makeParticle(w, h));
    particles.forEach((p) => { p.life = rand(0, p.maxLife); });

    let raf;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, w, h);

      // Ambient cursor glow
      if (mouse.x > 0) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 300);
        g.addColorStop(0,   'rgba(139,92,246,0.06)');
        g.addColorStop(0.5, 'rgba(99,102,241,0.025)');
        g.addColorStop(1,   'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        const t = p.life / p.maxLife;
        const fade = t < 0.1 ? t / 0.1 : t > 0.85 ? (1 - t) / 0.15 : 1;

        const [r, g, b] = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${p.alpha * fade})`;
        ctx.fill();

        if (p.life >= p.maxLife || p.y < -10) {
          particles[i] = makeParticle(w, h);
          particles[i].y = h + 5;
          particles[i].life = 0;
        }
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
