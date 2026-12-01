import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Download, ExternalLink, GraduationCap,
  Briefcase, Code2, Award, ArrowUpRight,
} from 'lucide-react';

const PDF_PATH = '/Awnish-Kumar-Jaiswal-Resume.pdf';

// ─────────────────────────────────────────────────────────────
// DATA (sourced from resume — do not add invented content)
// ─────────────────────────────────────────────────────────────
const highlights = [
  {
    icon: <GraduationCap size={18} />,
    title: 'Education',
    lines: [
      'B.Tech — Information Technology',
      'Dr. RML Avadh University, UP',
      'Expected July 2027 · GPA 3.5 / 4.0',
    ],
    color: '#A78BFA',
  },
  {
    icon: <Briefcase size={18} />,
    title: 'Experience',
    lines: [
      'Vocational Trainee — NTPC Rihand',
      'Virtual Intern — IBM Generative AI',
      'Web Dev Intern — CodSoft',
    ],
    color: '#8B5CF6',
  },
  {
    icon: <Code2 size={18} />,
    title: 'Core Stack',
    lines: [
      'React.js · Node.js · Express.js',
      'MongoDB · TypeScript · REST APIs',
      'JWT · TOTP · Jest · CI/CD',
    ],
    color: '#22D3EE',
  },
  {
    icon: <Award size={18} />,
    title: 'Achievements',
    lines: [
      'Smart India Hackathon — Round 1 & 2',
      'IBM PBEL Generative AI Certificate',
      'NTPC Vocational Training Certificate',
    ],
    color: '#6366F1',
  },
];

// ─────────────────────────────────────────────────────────────
// HIGHLIGHT CARD
// ─────────────────────────────────────────────────────────────
function HighlightCard({ item, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.3 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: 'rgba(20, 20, 27, 0.75)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 14,
        padding: '18px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        transition: 'border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease',
        willChange: 'transform',
        backdropFilter: 'blur(8px)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${item.color}45`;
        e.currentTarget.style.transform   = 'translateY(-3px)';
        e.currentTarget.style.boxShadow   = `0 10px 32px rgba(0,0,0,0.3), 0 0 0 1px ${item.color}18`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
        e.currentTarget.style.transform   = 'translateY(0)';
        e.currentTarget.style.boxShadow   = 'none';
      }}
    >
      {/* Icon + title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: `${item.color}18`,
            border: `1px solid ${item.color}30`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: item.color,
            flexShrink: 0,
          }}
        >
          {item.icon}
        </div>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: '0.9rem',
            color: '#F5F5F7',
          }}
        >
          {item.title}
        </span>
      </div>

      {/* Lines */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {item.lines.map((line, i) => (
          <p
            key={i}
            style={{
              fontSize: '0.8rem',
              color: i === 0 ? '#D1D5DB' : '#6B7280',
              fontFamily: "'Inter', sans-serif",
              lineHeight: 1.5,
            }}
          >
            {line}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// RESUME PREVIEW CARD  (document-style visual)
// ─────────────────────────────────────────────────────────────
function ResumePreviewCard({ inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 400,
        margin: '0 auto',
      }}
    >
      {/* Glow behind card */}
      <div
        style={{
          position: 'absolute',
          inset: '-20px',
          background:
            'radial-gradient(ellipse at 55% 45%, rgba(139,92,246,0.22) 0%, rgba(34,211,238,0.08) 55%, transparent 75%)',
          filter: 'blur(24px)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
        className="glow-pulse"
      />

      {/* Document card */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          background: 'rgba(14, 14, 20, 0.9)',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: 18,
          overflow: 'hidden',
          boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,92,246,0.15)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Document top bar */}
        <div
          style={{
            background: 'rgba(139,92,246,0.1)',
            borderBottom: '1px solid rgba(139,92,246,0.2)',
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', gap: 7 }}>
            {['#FF5F57', '#FFBD2E', '#28C840'].map((c) => (
              <div
                key={c}
                style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: c, opacity: 0.85 }}
              />
            ))}
          </div>
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: '0.65rem',
              color: '#6B7280',
              letterSpacing: '0.05em',
            }}
          >
            Awnish-Kumar-Jaiswal-Resume.pdf
          </span>
          <span
            style={{
              fontSize: '0.6rem',
              padding: '2px 8px',
              borderRadius: 4,
              background: 'rgba(139,92,246,0.15)',
              color: '#A78BFA',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
            }}
          >
            PDF
          </span>
        </div>

        {/* Document body */}
        <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Name + title */}
          <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 14 }}>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 800,
                fontSize: '1.3rem',
                color: '#F5F5F7',
                letterSpacing: '-0.02em',
                marginBottom: 4,
              }}
            >
              Awnish Kumar Jaiswal
            </h3>
            <p
              style={{
                fontSize: '0.78rem',
                color: '#8B5CF6',
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                marginBottom: 8,
              }}
            >
              Full Stack Web Developer
            </p>
            <p
              style={{
                fontSize: '0.7rem',
                color: '#52525B',
                fontFamily: 'monospace',
                letterSpacing: '0.03em',
              }}
            >
              MERN · React · Node.js · TypeScript
            </p>
          </div>

          {/* Summary skeleton lines */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <div
                style={{
                  width: 4,
                  height: 14,
                  borderRadius: 2,
                  background: 'linear-gradient(to bottom, #8B5CF6, #22D3EE)',
                }}
              />
              <span
                style={{
                  fontSize: '0.68rem',
                  color: '#8B5CF6',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                Profile
              </span>
            </div>
            {[90, 78, 85].map((w, i) => (
              <div
                key={i}
                style={{
                  height: 6,
                  width: `${w}%`,
                  background: 'rgba(255,255,255,0.07)',
                  borderRadius: 3,
                }}
              />
            ))}
          </div>

          {/* Two column sections */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { label: 'Experience', items: ['NTPC Rihand', 'IBM MOOC', 'CodSoft'], color: '#8B5CF6' },
              { label: 'Education',  items: ['B.Tech IT', 'RMLAU, UP', 'GPA 3.5/4.0'], color: '#22D3EE' },
            ].map((col) => (
              <div key={col.label}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                  <div
                    style={{
                      width: 3,
                      height: 10,
                      borderRadius: 2,
                      background: col.color,
                    }}
                  />
                  <span
                    style={{
                      fontSize: '0.6rem',
                      color: col.color,
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {col.label}
                  </span>
                </div>
                {col.items.map((item) => (
                  <div
                    key={item}
                    style={{
                      height: 5,
                      width: '100%',
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: 2,
                      marginBottom: 4,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Tech tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {['React', 'Node.js', 'MongoDB', 'TypeScript', 'JWT', 'REST API'].map((t) => (
              <span
                key={t}
                style={{
                  fontSize: '0.58rem',
                  padding: '2px 7px',
                  borderRadius: 4,
                  background: 'rgba(139,92,246,0.1)',
                  color: '#A78BFA',
                  fontFamily: 'monospace',
                  border: '1px solid rgba(139,92,246,0.2)',
                  whiteSpace: 'nowrap',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
            padding: '10px 18px',
            background: 'rgba(139,92,246,0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: '0.6rem', color: '#374151', fontFamily: 'monospace' }}>
            awnishkj2004@gmail.com
          </span>
          <span style={{ fontSize: '0.6rem', color: '#374151', fontFamily: 'monospace' }}>
            github.com/awnishkj
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN SECTION
// ─────────────────────────────────────────────────────────────
export default function Resume() {
  const sectionRef = useRef(null);
  const inView     = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="resume"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 10vw, 140px) 0',
        background: 'transparent',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient blobs */}
      <div
        className="ambient-blob"
        style={{
          width: 500,
          height: 500,
          top: '-5%',
          left: '-6%',
          background: 'radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 65%)',
        }}
      />
      <div
        className="ambient-blob"
        style={{
          width: 350,
          height: 350,
          bottom: '5%',
          right: '-4%',
          background: 'radial-gradient(ellipse, rgba(34,211,238,0.06) 0%, transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <div style={{ marginBottom: '4rem' }}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1rem' }}
          >
            06 / Resume
          </motion.p>

          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: '1rem' }}
          >
            My professional
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #6366F1, #22D3EE)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              profile.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: '0.97rem',
              color: '#71717A',
              fontFamily: "'Inter', sans-serif",
              maxWidth: 520,
              lineHeight: 1.78,
            }}
          >
            A snapshot of my education, experience, technical skills, and the work
            I've built so far.
          </motion.p>
        </div>

        {/* ── Two-column layout ── */}
        <div className="resume-grid">

          {/* Left — highlights grid + buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* 2×2 highlight cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.875rem',
              }}
              className="resume-cards"
            >
              {highlights.map((item, i) => (
                <HighlightCard key={item.title} item={item} index={i} inView={inView} />
              ))}
            </div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'flex', gap: '0.875rem', flexWrap: 'wrap' }}
            >
              {/* Download */}
              <a
                href={PDF_PATH}
                download="Awnish-Kumar-Jaiswal-Resume.pdf"
                aria-label="Download resume PDF"
                className="btn-primary"
                style={{
                  flex: '1 1 auto',
                  justifyContent: 'center',
                  textDecoration: 'none',
                  padding: '14px 24px',
                  fontSize: '0.9rem',
                  gap: 9,
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <Download size={16} />
                Download Resume
              </a>

              {/* View */}
              <a
                href={PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View resume PDF in new tab"
                style={{
                  flex: '1 1 auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 9,
                  padding: '14px 24px',
                  borderRadius: 12,
                  fontSize: '0.9rem',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  color: '#F5F5F7',
                  textDecoration: 'none',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  transition: 'border-color 0.25s ease, background 0.25s ease, transform 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(139,92,246,0.5)';
                  e.currentTarget.style.background   = 'rgba(139,92,246,0.07)';
                  e.currentTarget.style.transform    = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                  e.currentTarget.style.background   = 'rgba(255,255,255,0.04)';
                  e.currentTarget.style.transform    = 'translateY(0)';
                }}
              >
                <ExternalLink size={16} />
                View Resume
                <ArrowUpRight size={14} />
              </a>
            </motion.div>

            {/* Small note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              style={{
                fontSize: '0.75rem',
                color: '#374151',
                fontFamily: "'Inter', sans-serif",
              }}
            >
              PDF opens in a new tab · Last updated 2026
            </motion.p>
          </div>

          {/* Right — document preview */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              paddingTop: '0.5rem',
            }}
          >
            <ResumePreviewCard inView={inView} />
          </div>
        </div>
      </div>

      {/* Responsive layout */}
      <style>{`
        .resume-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.5rem;
          align-items: start;
        }
        @media (min-width: 1024px) {
          .resume-grid {
            grid-template-columns: 1fr 1fr;
            gap: 5rem;
          }
        }
        @media (max-width: 480px) {
          .resume-cards {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
