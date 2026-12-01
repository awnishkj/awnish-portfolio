import { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, ArrowDown, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/config';
import AnimatedTerminal from './AnimatedTerminal';

import profileImg from '../assets/profile.png';

// â”€â”€ Animation helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
});
const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.7, delay },
});

// â”€â”€ Profile photo with glow, border, hover depth â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Shows the real photo only when it loads successfully AND has real dimensions
// (naturalWidth > 4 filters out the 1Ã—1 transparent placeholder).
// Until then â€” or on any load error â€” renders the "AJ" initials avatar.
function ProfilePhoto({ px, py }) {
  // Start as false; flip to true only when a real image confirms it has content
  const [showPhoto, setShowPhoto] = useState(false);

  const handleLoad = (e) => {
    // A real portrait will be much wider than 4px
    if (e.currentTarget.naturalWidth > 4) {
      setShowPhoto(true);
    }
    // If still a tiny placeholder, stay on initials
  };

  const handleError = () => {
    setShowPhoto(false);
  };

  return (
    <motion.div
      style={{ position: 'relative', x: px, y: py }}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
    >
      {/* Outer ambient glow */}
      <div
        className="glow-pulse"
        style={{
          position: 'absolute', inset: '-18px', borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(139,92,246,0.28) 0%, rgba(34,211,238,0.12) 55%, transparent 75%)',
          filter: 'blur(16px)', pointerEvents: 'none', zIndex: 0,
        }}
      />

      {/* Gradient border ring */}
      <div
        style={{
          position: 'absolute', inset: '-6px', borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(139,92,246,0.6) 0%, rgba(99,102,241,0.35) 40%, rgba(34,211,238,0.45) 100%)',
          zIndex: 1, pointerEvents: 'none',
        }}
      />

      {/* Dark gap between ring and photo */}
      <div
        style={{
          position: 'absolute', inset: '-2px', borderRadius: '50%',
          background: '#09090B', zIndex: 2, pointerEvents: 'none',
        }}
      />

      {/* Photo / initials frame */}
      <div
        style={{
          position: 'relative', zIndex: 3,
          width: 220, height: 220, borderRadius: '50%', overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(139,92,246,0.2)',
          background: '#14141B',
        }}
      >
        {/* Initials â€” always rendered, hidden when real photo is confirmed */}
        <div
          style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(145deg, #1a1025 0%, #0f0f1a 60%, #0d1520 100%)',
            opacity: showPhoto ? 0 : 1,
            transition: 'opacity 0.4s ease',
            zIndex: 1,
          }}
        >
          {/* Decorative circle behind initials */}
          <div
            style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(circle at 50% 40%, rgba(139,92,246,0.15) 0%, transparent 65%)',
            }}
          />
          <span
            style={{
              position: 'relative', zIndex: 1,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800, fontSize: '4rem',
              letterSpacing: '-0.03em',
              background: 'linear-gradient(135deg, #8B5CF6, #6366F1, #22D3EE)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              userSelect: 'none',
            }}
          >
            AJ
          </span>
        </div>

        {/* Real photo â€” invisible until load confirms real dimensions */}
        {profileImg && (
          <img
            src={profileImg}
            alt="Awnish Kumar Jaiswal â€” Web Developer"
            onLoad={handleLoad}
            onError={handleError}
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'center 15%',
              display: 'block',
              opacity: showPhoto ? 1 : 0,
              transition: 'opacity 0.5s ease',
              zIndex: 2,
            }}
          />
        )}
      </div>

      {/* Floating "Available" badge */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        style={{
          position: 'absolute', bottom: 8, right: -12, zIndex: 4,
          display: 'flex', alignItems: 'center', gap: 7,
          padding: '6px 12px',
          background: '#0D0D12',
          border: '1px solid rgba(34,197,94,0.3)',
          borderRadius: 20,
          boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
          whiteSpace: 'nowrap',
        }}
      >
        <span
          style={{
            width: 7, height: 7, borderRadius: '50%',
            backgroundColor: '#22C55E', boxShadow: '0 0 7px #22C55E',
            display: 'inline-block', flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: '0.68rem', fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600, color: '#86EFAC', letterSpacing: '0.03em',
          }}
        >
          Available
        </span>
      </motion.div>

      {/* Floating React badge */}
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.6, duration: 0.5 }}
        style={{
          position: 'absolute', top: 10, left: -16, zIndex: 4,
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 11px',
          background: '#0D0D12',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: 10,
          boxShadow: '0 6px 20px rgba(0,0,0,0.4), 0 0 14px rgba(139,92,246,0.1)',
        }}
      >
        <span style={{ fontSize: '0.78rem' }}>âš›ï¸</span>
        <span
          style={{
            fontSize: '0.68rem', fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600, color: '#A78BFA',
          }}
        >
          React
        </span>
      </motion.div>
    </motion.div>
  );
}

// â”€â”€ Code editor card â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function CodeCard({ px, py }) {
  return (
    <motion.div
      className="shimmer-effect"
      style={{
        position: 'relative',
        background: '#14141B',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 24px 70px rgba(0,0,0,0.6), 0 0 0 1px rgba(139,92,246,0.1)',
        x: px,
        y: py,
      }}
    >
      {/* Title bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ display: 'flex', gap: 7 }}>
          {['#FF5F57', '#FFBD2E', '#28C840'].map((c) => (
            <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: c, opacity: 0.9 }} />
          ))}
        </div>
        <span style={{ fontSize: '0.7rem', color: '#6B7280', fontFamily: 'monospace' }}>developer.js</span>
        <span style={{ fontSize: '0.62rem', padding: '2px 8px', borderRadius: 4, background: 'rgba(139,92,246,0.15)', color: '#A78BFA', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600 }}>JS</span>
      </div>

      {/* Code body */}
      <div style={{ padding: '16px 18px 14px', fontFamily: "'JetBrains Mono','Fira Code',monospace", fontSize: '0.76rem', lineHeight: 1.78 }}>
        <CL n={1}><span className="code-keyword">const</span> <span className="code-prop">developer</span> <span className="code-punct">= {'{'}</span></CL>
        <CL n={2} i={1}><span className="code-prop">name</span><span className="code-punct">: </span><span className="code-string">"Awnish"</span><span className="code-punct">,</span></CL>
        <CL n={3} i={1}><span className="code-prop">role</span><span className="code-punct">: </span><span className="code-string">"Web Developer"</span><span className="code-punct">,</span></CL>
        <CL n={4} i={1}><span className="code-prop">stack</span><span className="code-punct">: [</span><span className="code-string">"React"</span><span className="code-punct">, </span><span className="code-string">"Python"</span><span className="code-punct">],</span></CL>
        <CL n={5} i={1}><span className="code-prop">available</span><span className="code-punct">: </span><span className="code-value">true</span><span className="code-punct">,</span></CL>
        <CL n={6}><span className="code-punct">{'};'}</span></CL>
        <div style={{ marginTop: 8 }}>
          <CL n={8}><span className="code-comment">{'// Let\'s build something great ðŸš€'}</span></CL>
        </div>
      </div>

      {/* Status bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '5px 16px', borderTop: '1px solid rgba(255,255,255,0.04)', background: 'rgba(139,92,246,0.07)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#22C55E', boxShadow: '0 0 6px #22C55E' }} />
          <span style={{ fontSize: '0.62rem', color: '#6B7280', fontFamily: 'monospace' }}>ready</span>
        </div>
        <span style={{ fontSize: '0.62rem', color: '#374151', fontFamily: 'monospace' }}>UTF-8</span>
      </div>
    </motion.div>
  );
}

function CL({ n, i = 0, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
      <span style={{ color: '#1F2937', fontSize: '0.68rem', minWidth: 14, textAlign: 'right', userSelect: 'none', flexShrink: 0, marginTop: 2 }}>{n}</span>
      <span style={{ paddingLeft: i * 14 }}>{children}</span>
    </div>
  );
}

// â”€â”€ Right-side composite scene â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Layout: profile photo top-centre, code card bottom-left,
// terminal bottom-right. Orbital rings frame the photo.
// ── Rotating role chip ──────────────────────────────────────
const ROLES = ['Full Stack Developer', 'React Developer', 'Software Engineer'];

function RotatingRole() {
  const [index, setIndex] = useState(0);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '5px 14px', borderRadius: 20,
        border: '1px solid rgba(139,92,246,0.25)',
        background: 'rgba(139,92,246,0.07)',
        fontSize: '0.78rem', fontFamily: "'Space Grotesk',sans-serif",
        fontWeight: 600, letterSpacing: '0.08em', color: '#A78BFA',
        minWidth: 230, height: 30, position: 'relative',
      }}
    >
      <span style={{ width:6,height:6,borderRadius:'50%',background:'#8B5CF6',boxShadow:'0 0 8px #8B5CF6',display:'inline-block',flexShrink:0 }} />
      <div style={{ position:'relative',flex:1,height:'1.2em',overflow:'hidden' }}>
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ position:'absolute',left:0,top:0,whiteSpace:'nowrap' }}
          >
            {ROLES[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

function HeroScene() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sp = { stiffness: 55, damping: 20 };

  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]),   sp);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]),   sp);
  const p1x  = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), sp);
  const p1y  = useSpring(useTransform(my, [-0.5, 0.5], [-7, 7]),   sp);
  const p2x  = useSpring(useTransform(mx, [-0.5, 0.5], [7, -7]),   sp);
  const p2y  = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]),   sp);
  const p3x  = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]),   sp);
  const p3y  = useSpring(useTransform(my, [-0.5, 0.5], [-3, 3]),   sp);

  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onMove = useCallback((e) => {
    if (isTouch || reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width  - 0.5);
    my.set((e.clientY - r.top)  / r.height - 0.5);
  }, [mx, my]);
  const onLeave = useCallback(() => { mx.set(0); my.set(0); }, [mx, my]);

  // Floating programming symbols
  const symbols = [
    { sym: '{ }', top: '5%',  left: '2%',  size: '0.72rem', color: '#C084FC', px: p2x, py: p2y },
    { sym: '</>', top: '8%',  left: '75%', size: '0.68rem', color: '#86EFAC', px: p1x, py: p1y },
    { sym: '( )', top: '88%', left: '5%',  size: '0.65rem', color: '#FCD34D', px: p3x, py: p3y },
    { sym: '#',   top: '90%', left: '72%', size: '0.72rem', color: '#22D3EE', px: p1x, py: p1y },
    { sym: 'â†’',   top: '50%', left: '94%', size: '0.85rem', color: '#8B5CF6', px: p2x, py: p2y },
  ];

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="perspective-wrapper"
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 500,
        minHeight: 520,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '1rem',
      }}
    >
      {/* Global scene ambient */}
      <div
        className="glow-pulse"
        style={{
          position: 'absolute', inset: '-5%', borderRadius: '50%', zIndex: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse at 50% 35%, rgba(139,92,246,0.14) 0%, rgba(99,102,241,0.06) 50%, transparent 70%)',
          filter: 'blur(32px)',
        }}
      />

      {/* Orbital rings centred on photo */}
      <div className="orbit-spin-slow"    style={{ position: 'absolute', top: '15%', left: '50%', width: 300, height: 300, marginLeft: -150, marginTop: -10, borderRadius: '50%', border: '1px solid rgba(139,92,246,0.1)', pointerEvents: 'none', zIndex: 1 }} />
      <div className="orbit-spin-reverse" style={{ position: 'absolute', top: '15%', left: '50%', width: 240, height: 240, marginLeft: -120, marginTop: 20,  borderRadius: '50%', border: '1px dashed rgba(99,102,241,0.12)', pointerEvents: 'none', zIndex: 1 }} />

      {/* Floating symbols */}
      {symbols.map(({ sym, top, left, size, color, px, py }, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ delay: 1.3 + idx * 0.1 }}
          style={{
            position: 'absolute', top, left,
            fontFamily: 'monospace', fontSize: size, color,
            userSelect: 'none', pointerEvents: 'none', zIndex: 2,
            x: px, y: py,
          }}
        >
          {sym}
        </motion.span>
      ))}

      {/* â”€â”€ Profile photo â€” centred top â”€â”€ */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', zIndex: 5 }}>
        <motion.div
          style={{
            rotateX: reduced ? 0 : rotX,
            rotateY: reduced ? 0 : rotY,
            transformStyle: 'preserve-3d',
          }}
        >
          <ProfilePhoto px={p3x} py={p3y} />
        </motion.div>
      </div>

      {/* â”€â”€ Code card â€” bottom left â”€â”€ */}
      <motion.div
        initial={{ opacity: 0, y: 24, x: -16 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          zIndex: 4,
          width: '58%',
          x: p2x,
          y: p2y,
        }}
      >
        <CodeCard px={p3x} py={p3y} />
      </motion.div>

      {/* â”€â”€ Terminal â€” bottom right â”€â”€ */}
      <motion.div
        initial={{ opacity: 0, y: 24, x: 16 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ delay: 0.95, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          zIndex: 4,
          width: '58%',
          x: p1x,
          y: p1y,
        }}
      >
        <AnimatedTerminal autoStart />
      </motion.div>
    </div>
  );
}

// â”€â”€ Main Hero section â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function Hero() {
  const handleScroll = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'transparent',
        paddingTop: 80,
        zIndex: 1,
      }}
    >
      {/* Background grid */}
      <div className="bg-grid-pattern" style={{ position: 'absolute', inset: 0, opacity: 0.5, pointerEvents: 'none', zIndex: 0 }} />

      {/* Ambient blobs */}
      <div className="ambient-blob glow-pulse" style={{ width: 700, height: 700, top: '-15%', left: '-8%', zIndex: 0, background: 'radial-gradient(ellipse,rgba(139,92,246,0.1) 0%,transparent 65%)' }} />
      <div className="ambient-blob glow-pulse" style={{ width: 500, height: 500, bottom: '-5%', right: '-8%', zIndex: 0, background: 'radial-gradient(ellipse,rgba(34,211,238,0.06) 0%,transparent 65%)', animationDelay: '2s' }} />

      {/* Main content grid */}
      <div
        className="max-w-7xl mx-auto px-6 w-full hero-grid"
        style={{ position: 'relative', zIndex: 2 }}
      >

        {/* â”€â”€ Left: Text content â”€â”€ */}
        <div>
          {/* Greeting label */}
          <motion.div {...fadeIn(0.15)}>
            <span
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                fontSize: '0.75rem', fontFamily: "'Space Grotesk',sans-serif",
                fontWeight: 600, letterSpacing: '0.28em', textTransform: 'uppercase',
                color: '#8B5CF6', marginBottom: '1.5rem',
              }}
            >
              <span style={{ width: 32, height: 1, background: 'linear-gradient(90deg,#8B5CF6,transparent)', display: 'inline-block' }} />
              Hello, World! I'm
            </span>
          </motion.div>

          {/* Name heading */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, lineHeight: 1.04, letterSpacing: '-0.03em', marginBottom: '1.5rem' }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl"
          >
            <span style={{ color: '#F5F5F7', display: 'block' }}>Awnish Kumar</span>
            <span style={{ display: 'block', background: 'linear-gradient(135deg,#8B5CF6 0%,#6366F1 45%,#22D3EE 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Jaiswal.
            </span>
          </motion.h1>

          {/* Animated rotating role */}
          <motion.div {...fadeIn(0.4)} style={{ marginBottom: '1rem' }}>
            <RotatingRole />
          </motion.div>

          {/* Tagline */}
          <motion.p
            {...fadeUp(0.5)}
            style={{ fontSize: 'clamp(1rem,1.8vw,1.15rem)', fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, color: '#D1D5DB', maxWidth: 500, marginBottom: '0.75rem' }}
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Description */}
          <motion.p
            {...fadeUp(0.6)}
            style={{ fontSize: '0.93rem', fontFamily: "'Inter',sans-serif", color: '#71717A', lineHeight: 1.8, maxWidth: 480, marginBottom: '2.25rem' }}
          >
            I enjoy creating modern web applications, exploring emerging technologies,
            and solving real-world problems through code.
          </motion.p>

          {/* CTA buttons */}
          <motion.div {...fadeUp(0.7)} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: '2.5rem' }}>
            <button className="btn-primary" onClick={() => handleScroll('#projects')} aria-label="Explore projects">
              Explore My Work
              <motion.span animate={{ x: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}>
                <ArrowRight size={15} />
              </motion.span>
            </button>
            <button className="btn-outline" onClick={() => handleScroll('#contact')} aria-label="Get in touch">
              Get In Touch
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div {...fadeIn(0.9)} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: '0.68rem', color: '#374151', fontFamily: "'Inter',sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Find me on
            </span>
            {[
              { href: personalInfo.github,   icon: <Github size={16} />,   label: 'GitHub'   },
              { href: personalInfo.linkedin, icon: <Linkedin size={16} />, label: 'LinkedIn' },
            ].map(({ href, icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: 10, color: '#6B7280', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)', textDecoration: 'none', transition: 'color 0.2s ease,border-color 0.2s ease,background 0.2s ease' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#8B5CF6'; e.currentTarget.style.borderColor = 'rgba(139,92,246,0.4)'; e.currentTarget.style.background = 'rgba(139,92,246,0.08)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#6B7280'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
              >
                {icon}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* â”€â”€ Right: Scene (photo + code card + terminal) â”€â”€ */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.95, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="hero-scene-wrapper"
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          <HeroScene />
        </motion.div>

        {/* Mobile: photo shown below text, scene hidden */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="hero-mobile-photo"
          style={{ display: 'none', justifyContent: 'center' }}
        >
          <ProfilePhoto px={0} py={0} />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        onClick={() => handleScroll('#about')}
        aria-label="Scroll to about section"
        style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', zIndex: 2 }}
      >
        <span style={{ fontSize: '0.62rem', color: '#374151', fontFamily: "'Inter',sans-serif", letterSpacing: '0.18em', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}>
          <ArrowDown size={14} color="#374151" />
        </motion.div>
      </motion.button>

      {/* Responsive layout rules */}
      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }
        .hero-scene-wrapper  { display: none; }
        .hero-mobile-photo   { display: flex; }

        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr;
            gap: 5rem;
          }
          .hero-scene-wrapper  { display: flex !important; }
          .hero-mobile-photo   { display: none !important; }
        }

        @media (min-width: 768px) and (max-width: 1023px) {
          .hero-scene-wrapper  { display: flex !important; }
          .hero-mobile-photo   { display: none !important; }
          .hero-scene-wrapper > div { transform: scale(0.82); transform-origin: center top; }
        }

        @keyframes glowPulse {
          0%, 100% { opacity: 0.5; }
          50%       { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
