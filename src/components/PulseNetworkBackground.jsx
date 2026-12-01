import { useEffect, useRef } from 'react';

// ─────────────────────────────────────────────────────────────
// PULSE NETWORK BACKGROUND
// A live animated particle network with glowing pulses traveling
// along edges. Pure Canvas 2D — no external libraries.
// ─────────────────────────────────────────────────────────────

// ── Helpers ──────────────────────────────────────────────────
function rand(min, max) { return Math.random() * (max - min) + min; }
function randInt(min, max) { return Math.floor(rand(min, max + 1)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function dist2(ax, ay, bx, by) {
  const dx = ax - bx, dy = ay - by;
  return dx * dx + dy * dy;
}

// ── Colour palette per canvas region ─────────────────────────
// Returns an rgba string for a point at (nx, ny) in [0,1] normalised coords.
function atmosphereColor(nx, ny, alpha) {
  // left violet/purple → centre cyan → right blue
  const r = Math.round(lerp(lerp(120, 34, nx), lerp(60, 20, nx), ny));
  const g = Math.round(lerp(lerp(40, 211, nx), lerp(10, 80, nx), ny));
  const b = Math.round(lerp(lerp(246, 238, nx), lerp(220, 255, nx), ny));
  return `rgba(${r},${g},${b},${alpha})`;
}

// Pulse colours pool
const PULSE_COLORS = [
  [34, 211, 238],   // cyan
  [99, 102, 241],   // indigo
  [139, 92, 246],   // violet
  [59, 130, 246],   // blue
  [236, 254, 255],  // near-white
  [167, 139, 250],  // light violet
];

// ── Particle factory ─────────────────────────────────────────
function makeParticle(w, h, layer) {
  // layer: 0 = bg (small/slow), 1 = mid, 2 = fg (large/fast)
  const speedMul  = layer === 0 ? 0.18 : layer === 1 ? 0.38 : 0.6;
  const sizeMul   = layer === 0 ? 0.9  : layer === 1 ? 1.4  : 2.0;
  const alphaMul  = layer === 0 ? 0.35 : layer === 1 ? 0.65 : 0.9;
  return {
    x:        rand(0, w),
    y:        rand(0, h),
    vx:       rand(-speedMul, speedMul),
    vy:       rand(-speedMul, speedMul),
    // wander: smooth direction change
    ax:       0,
    ay:       0,
    r:        rand(1.0, 1.8) * sizeMul,
    alpha:    rand(0.3, 0.7) * alphaMul,
    pulseAmt: 0,       // extra brightness when pulse arrives
    layer,
  };
}

// ── Pulse factory ─────────────────────────────────────────────
// edgeIndex: index into the edges array
function makePulse(edgeIndex, edges, particles) {
  const [ai, bi] = edges[edgeIndex];
  const color = PULSE_COLORS[randInt(0, PULSE_COLORS.length - 1)];
  return {
    edgeIndex,
    ai, bi,
    t:      0,                        // 0 → 1 progress along edge
    speed:  rand(0.004, 0.012),
    color,
    size:   rand(2.5, 5),
    bright: rand(0.7, 1.0),
    trail:  [],                        // [{x,y,alpha}]
    done:   false,
  };
}

// ─────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────
export default function PulseNetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none)').matches;
    const isMobile = window.innerWidth < 768;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // ── Sizing ───────────────────────────────────────────────
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = window.innerWidth;
    let H = window.innerHeight;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W   = window.innerWidth;
      H   = window.innerHeight;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width  = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // ── Particle counts per layer ────────────────────────────
    const mobile = W < 768;
    const COUNTS = mobile
      ? [30, 50, 15]   // bg, mid, fg
      : [60, 110, 30];

    // ── Build particles ──────────────────────────────────────
    const particles = [];
    COUNTS.forEach((count, layer) => {
      for (let i = 0; i < count; i++) {
        particles.push(makeParticle(W, H, layer));
      }
    });
    const N = particles.length;

    // ── Connection distance thresholds per layer ─────────────
    const CONNECT_DIST = mobile ? 100 : 150;
    const CONNECT_DIST2 = CONNECT_DIST * CONNECT_DIST;

    // ── Edge list (recalculated each frame) ──────────────────
    let edges = [];

    // ── Pulses ───────────────────────────────────────────────
    const pulses = [];
    const MAX_PULSES = mobile ? 8 : 20;

    // ── Mouse ─────────────────────────────────────────────────
    const mouse = { x: -9999, y: -9999 };
    if (!isTouch) {
      window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }, { passive: true });
    }

    // ── Wander noise (pseudo-perlin via sinusoidal) ──────────
    let frame = 0;

    function wander(p, i) {
      // Each particle gets a unique phase so they drift independently
      const t = frame * 0.0008 + i * 2.399;
      p.ax = Math.sin(t) * 0.004;
      p.ay = Math.cos(t * 1.3) * 0.004;
    }

    // ── Spawn a new pulse on a random valid edge ─────────────
    function spawnPulse() {
      if (edges.length === 0) return;
      if (pulses.length >= MAX_PULSES) return;
      // Prefer mid-layer edges (better visible)
      const edgeIdx = randInt(0, edges.length - 1);
      pulses.push(makePulse(edgeIdx, edges, particles));
    }

    // ── Background gradient (drawn once per frame) ───────────
    function drawBackground() {
      // Deep black base
      ctx.fillStyle = '#03040A';
      ctx.fillRect(0, 0, W, H);

      // Left violet bloom
      const gL = ctx.createRadialGradient(W * 0.08, H * 0.4, 0, W * 0.08, H * 0.4, W * 0.5);
      gL.addColorStop(0, 'rgba(100,40,220,0.12)');
      gL.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gL;
      ctx.fillRect(0, 0, W, H);

      // Centre cyan mist
      const gC = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, W * 0.45);
      gC.addColorStop(0, 'rgba(10,80,120,0.09)');
      gC.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gC;
      ctx.fillRect(0, 0, W, H);

      // Right blue
      const gR = ctx.createRadialGradient(W * 0.9, H * 0.5, 0, W * 0.9, H * 0.5, W * 0.45);
      gR.addColorStop(0, 'rgba(30,60,180,0.1)');
      gR.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gR;
      ctx.fillRect(0, 0, W, H);

      // Bottom magenta/purple accent
      const gB = ctx.createRadialGradient(W * 0.5, H, 0, W * 0.5, H, W * 0.6);
      gB.addColorStop(0, 'rgba(120,20,160,0.07)');
      gB.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gB;
      ctx.fillRect(0, 0, W, H);
    }

    // ── Draw connections ──────────────────────────────────────
    function drawEdges() {
      edges = [];
      for (let i = 0; i < N - 1; i++) {
        const pi = particles[i];
        for (let j = i + 1; j < N; j++) {
          const pj = particles[j];
          // Only connect within same or adjacent layers
          if (Math.abs(pi.layer - pj.layer) > 1) continue;
          const d2 = dist2(pi.x, pi.y, pj.x, pj.y);
          if (d2 > CONNECT_DIST2) continue;

          const d = Math.sqrt(d2);
          const proximity = 1 - d / CONNECT_DIST;

          // Colour blended from both endpoints' canvas positions
          const mx_ = (pi.x + pj.x) * 0.5 / W;
          const my_ = (pi.y + pj.y) * 0.5 / H;
          const baseAlpha = proximity * 0.22 * ((pi.layer + pj.layer) / 4 + 0.3);

          ctx.beginPath();
          ctx.moveTo(pi.x, pi.y);
          ctx.lineTo(pj.x, pj.y);
          ctx.strokeStyle = atmosphereColor(mx_, my_, baseAlpha);
          ctx.lineWidth = proximity * 0.9 + 0.1;
          ctx.stroke();

          // Store edge for pulse travel
          if (pi.layer >= 1 && pj.layer >= 1) {
            edges.push([i, j]);
          }
        }
      }
    }

    // ── Draw particles ────────────────────────────────────────
    function drawParticles() {
      for (let i = 0; i < N; i++) {
        const p = particles[i];
        const nx = p.x / W;
        const ny = p.y / H;

        // Extra glow when pulse nearby
        const glow = p.pulseAmt;
        p.pulseAmt = Math.max(0, p.pulseAmt - 0.03);

        if (glow > 0.05) {
          const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
          gr.addColorStop(0, atmosphereColor(nx, ny, glow * 0.6));
          gr.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + glow * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = atmosphereColor(nx, ny, p.alpha + glow * 0.5);
        ctx.fill();
      }
    }

    // ── Draw pulses ───────────────────────────────────────────
    function drawPulses() {
      for (let k = pulses.length - 1; k >= 0; k--) {
        const pulse = pulses[k];
        pulse.t += pulse.speed;

        if (pulse.t >= 1) {
          // Activate destination node glow
          particles[pulse.bi].pulseAmt = Math.min(1, particles[pulse.bi].pulseAmt + 0.9);
          pulse.done = true;
          pulses.splice(k, 1);
          continue;
        }

        const pa = particles[pulse.ai];
        const pb = particles[pulse.bi];
        const px = lerp(pa.x, pb.x, pulse.t);
        const py = lerp(pa.y, pb.y, pulse.t);

        // Activate source node at start
        if (pulse.t < 0.05) {
          pa.pulseAmt = Math.min(1, pa.pulseAmt + 0.6);
        }

        // Fade in/out envelope
        const env = pulse.t < 0.12
          ? pulse.t / 0.12
          : pulse.t > 0.85
          ? (1 - pulse.t) / 0.15
          : 1;

        const [pr, pg, pb2] = pulse.color;
        const alpha = env * pulse.bright;

        // Trail
        pulse.trail.push({ x: px, y: py, a: alpha });
        if (pulse.trail.length > 18) pulse.trail.shift();

        // Draw trail
        for (let t = 0; t < pulse.trail.length; t++) {
          const frac = t / pulse.trail.length;
          const pt   = pulse.trail[t];
          const ta   = pt.a * frac * 0.55;
          if (ta < 0.01) continue;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pulse.size * frac * 0.65, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${pr},${pg},${pb2},${ta})`;
          ctx.fill();
        }

        // Outer glow
        const gr = ctx.createRadialGradient(px, py, 0, px, py, pulse.size * 3.5);
        gr.addColorStop(0, `rgba(${pr},${pg},${pb2},${alpha * 0.6})`);
        gr.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(px, py, pulse.size * 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Bright core
        ctx.beginPath();
        ctx.arc(px, py, pulse.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pr},${pg},${pb2},${alpha})`;
        ctx.fill();

        // White hot centre
        ctx.beginPath();
        ctx.arc(px, py, pulse.size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha * 0.8})`;
        ctx.fill();
      }
    }

    // ── Cursor repulsion ──────────────────────────────────────
    function applyCursorEffect() {
      if (mouse.x < -999) return;
      const CURSOR_DIST = 120;
      const CURSOR_DIST2 = CURSOR_DIST * CURSOR_DIST;
      for (let i = 0; i < N; i++) {
        const p = particles[i];
        const d2 = dist2(p.x, p.y, mouse.x, mouse.y);
        if (d2 < CURSOR_DIST2 && d2 > 0) {
          const d = Math.sqrt(d2);
          const force = (1 - d / CURSOR_DIST) * 0.012;
          p.vx += (p.x - mouse.x) / d * force;
          p.vy += (p.y - mouse.y) / d * force;
        }
      }
    }

    // ── Update particles ──────────────────────────────────────
    function updateParticles() {
      for (let i = 0; i < N; i++) {
        const p = particles[i];
        wander(p, i);

        p.vx = (p.vx + p.ax) * 0.995;
        p.vy = (p.vy + p.ay) * 0.995;

        // Speed cap
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const maxSpd = p.layer === 0 ? 0.25 : p.layer === 1 ? 0.5 : 0.75;
        if (spd > maxSpd) {
          p.vx = (p.vx / spd) * maxSpd;
          p.vy = (p.vy / spd) * maxSpd;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges with margin
        const M = 30;
        if (p.x < -M)   p.x = W + M;
        if (p.x > W + M) p.x = -M;
        if (p.y < -M)   p.y = H + M;
        if (p.y > H + M) p.y = -M;
      }
    }

    // ── Pulse spawner ─────────────────────────────────────────
    let spawnTimer = 0;
    const SPAWN_INTERVAL = mobile ? 28 : 18; // frames between attempts

    // ── Main loop ─────────────────────────────────────────────
    let raf;

    if (reduced) {
      // Static render — one frame only
      drawBackground();
      drawEdges();
      drawParticles();
      return () => { window.removeEventListener('resize', resize); };
    }

    function loop() {
      raf = requestAnimationFrame(loop);
      frame++;

      updateParticles();
      applyCursorEffect();

      drawBackground();
      drawEdges();
      drawParticles();
      drawPulses();

      // Spawn pulses
      spawnTimer++;
      if (spawnTimer >= SPAWN_INTERVAL) {
        spawnTimer = 0;
        // Occasionally spawn 2 at once for richness
        spawnPulse();
        if (!mobile && Math.random() < 0.3) spawnPulse();
      }
    }

    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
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
