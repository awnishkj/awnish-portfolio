import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, ArrowUpRight, CheckCircle, Layers } from 'lucide-react';

// ─────────────────────────────────────────────────────────────
// Extra case-study details keyed by project id.
// Only factual content — nothing invented.
// ─────────────────────────────────────────────────────────────
const caseStudyDetails = {
  '01': {
    purpose:
      'Built during a vocational training at NTPC Rihand, AssetTrack addresses the real-world challenge of tracking hundreds of organizational IT assets across departments without a reliable system.',
    solution:
      'A full-stack MERN platform where assets are registered with auto-generated QR codes. Staff scan QR codes to look up or update asset status. Role-based access ensures only authorised roles can modify records.',
    challenges: [
      'Implementing TOTP-based MFA securely without third-party auth services.',
      'Generating and embedding QR codes dynamically on the server side.',
      'Designing a role hierarchy (Admin / Manager / User) that is enforced at both API and UI layers.',
      'Deploying a full MERN stack across Vercel (frontend) and Render (backend) with MongoDB Atlas.',
    ],
  },
  '02': {
    purpose:
      'Academic research papers are dense and time-consuming. ResearchIQ was built to let students and researchers quickly extract key insights from PDFs through a conversational interface.',
    solution:
      'Uses an LLM backend with carefully engineered prompts to summarise uploaded documents and answer natural-language questions about their content, keeping responses accurate and concise.',
    challenges: [
      'Prompt engineering to keep AI responses factually grounded in the document.',
      'Managing context window limits for long academic papers.',
      'Providing a conversational multi-turn interface over a stateless API.',
    ],
  },
  '03': {
    purpose:
      'A production-grade e-commerce backend demonstrating real-world MERN architecture with TypeScript, covering auth, catalog, cart, and orders.',
    solution:
      'RESTful API with 15+ routes, JWT auth, Redux state management on the frontend, and a CI/CD pipeline. TypeScript enforces type safety across the codebase.',
    challenges: [
      'Keeping API response times under 300ms with optimised MongoDB queries.',
      'State synchronisation between cart, catalog, and order modules using Redux.',
      'Setting up a reliable CI/CD pipeline for automated deployment.',
    ],
  },
  '04': {
    purpose:
      'Ayodhya Blossom simplifies the donation experience with a clean form flow, real-time validation, and automated acknowledgement emails — reducing friction for donors.',
    solution:
      'A React frontend with Tailwind CSS and form validation, backed by a Node.js server using the Gmail API to send automated confirmation emails. Jest unit tests cover the core donation flows.',
    challenges: [
      'Achieving 80%+ Jest coverage on asynchronous email flows.',
      'Real-time form error feedback without layout shifts.',
      'Integrating Gmail OAuth securely in a Node.js backend.',
    ],
  },
  '05': {
    purpose:
      'A backend system to manage restaurant operations — menu items, orders, and user accounts — through a clean RESTful API.',
    solution:
      'Django 4.2 with Django REST Framework provides a modular app structure (account, home, products, orders) with the Django admin dashboard for management.',
    challenges: [
      'Structuring Django apps for clean separation of concerns.',
      'Implementing DRF serialisers for nested order/product relationships.',
    ],
  },
};

// ─────────────────────────────────────────────────────────────
// MODAL COMPONENT
// ─────────────────────────────────────────────────────────────
export default function ProjectModal({ project, onClose }) {
  const overlayRef  = useRef(null);
  const closeRef    = useRef(null);
  const extra       = caseStudyDetails[project?.id] || {};
  const hasRealGithub = project?.githubUrl && project.githubUrl !== '#';

  // Lock scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  // Escape key closes
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    // Focus the close button for keyboard users
    closeRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Click outside panel closes
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  if (!project) return null;

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        ref={overlayRef}
        onClick={handleOverlayClick}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2000,
          background: 'rgba(0,0,0,0.75)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          overflowY: 'auto',
        }}
        aria-modal="true"
        role="dialog"
        aria-label={`${project.title} case study`}
      >
        {/* Panel */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: '#14141B',
            border: `1px solid ${project.color}35`,
            borderRadius: 20,
            width: '100%',
            maxWidth: 760,
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative',
            boxShadow: `0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px ${project.color}20`,
          }}
        >
          {/* Top colour strip */}
          <div
            style={{
              height: 3,
              background: `linear-gradient(90deg, ${project.color}, ${project.color}80, transparent)`,
              borderRadius: '20px 20px 0 0',
            }}
          />

          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              padding: '24px 28px 20px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span
                  style={{
                    fontSize: '0.65rem',
                    padding: '3px 10px',
                    borderRadius: 20,
                    background: `${project.color}14`,
                    color: project.color,
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    border: `1px solid ${project.color}28`,
                  }}
                >
                  {project.category}
                </span>
                <span
                  style={{
                    fontSize: '0.65rem',
                    color: '#52525B',
                    fontFamily: 'monospace',
                    letterSpacing: '0.08em',
                  }}
                >
                  {project.id}
                </span>
              </div>
              <h2
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(1.4rem, 3vw, 1.9rem)',
                  color: '#F5F5F7',
                  letterSpacing: '-0.02em',
                  marginBottom: 4,
                  lineHeight: 1.1,
                }}
              >
                {project.title}
              </h2>
              <p
                style={{
                  fontSize: '0.82rem',
                  color: project.color,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 500,
                  opacity: 0.8,
                }}
              >
                {project.subtitle}
              </p>
            </div>

            {/* Close button */}
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close case study"
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#71717A',
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'color 0.2s, background 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#F5F5F7';
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#71717A';
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 28 }}>

            {/* Overview */}
            <Section title="Overview" color={project.color}>
              <p style={bodyText}>{project.description}</p>
            </Section>

            {/* Purpose */}
            {extra.purpose && (
              <Section title="Purpose & Problem" color={project.color}>
                <p style={bodyText}>{extra.purpose}</p>
              </Section>
            )}

            {/* Solution */}
            {extra.solution && (
              <Section title="Solution" color={project.color}>
                <p style={bodyText}>{extra.solution}</p>
              </Section>
            )}

            {/* Key features */}
            {project.features && project.features.length > 0 && (
              <Section title="Key Features" color={project.color}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                    gap: '8px',
                  }}
                >
                  {project.features.map((f) => (
                    <div
                      key={f}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '8px 12px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: 8,
                      }}
                    >
                      <CheckCircle size={13} color={project.color} style={{ flexShrink: 0 }} />
                      <span
                        style={{
                          fontSize: '0.8rem',
                          color: '#D1D5DB',
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* Challenges */}
            {extra.challenges && extra.challenges.length > 0 && (
              <Section title="Implementation Challenges" color={project.color}>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {extra.challenges.map((c, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        gap: 10,
                        fontSize: '0.82rem',
                        color: '#A1A1AA',
                        fontFamily: "'Inter', sans-serif",
                        lineHeight: 1.65,
                      }}
                    >
                      <span
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: '50%',
                          background: project.color,
                          marginTop: 7,
                          flexShrink: 0,
                        }}
                      />
                      {c}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {/* Technologies */}
            <Section title="Technologies" color={project.color}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: '0.76rem',
                        padding: '4px 11px',
                        borderRadius: 7,
                        background: `${project.color}0F`,
                        color: project.color,
                        fontFamily: 'monospace',
                        border: `1px solid ${project.color}25`,
                        fontWeight: 600,
                      }}
                    >
                      <Layers size={11} />
                      {tag}
                    </span>
                  ))}
                </div>
                {project.deployTags && project.deployTags.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        color: '#52525B',
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        marginRight: 4,
                        alignSelf: 'center',
                      }}
                    >
                      Deploy:
                    </span>
                    {project.deployTags.map((d) => (
                      <span
                        key={d}
                        style={{
                          fontSize: '0.72rem',
                          padding: '3px 9px',
                          borderRadius: 5,
                          background: 'rgba(255,255,255,0.04)',
                          color: '#6B7280',
                          fontFamily: 'monospace',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Section>

            {/* CTA links */}
            <div
              style={{
                display: 'flex',
                gap: 10,
                flexWrap: 'wrap',
                paddingTop: 4,
                borderTop: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {hasRealGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 20px',
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#D1D5DB',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    textDecoration: 'none',
                    transition: 'background 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  }}
                >
                  <Github size={16} />
                  View Source
                  <ArrowUpRight size={13} />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 20px',
                    borderRadius: 10,
                    background: `${project.color}18`,
                    border: `1px solid ${project.color}40`,
                    color: '#F5F5F7',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    textDecoration: 'none',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = `${project.color}28`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = `${project.color}18`; }}
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Small helpers ────────────────────────────────────────────
function Section({ title, color, children }) {
  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            width: 3,
            height: 16,
            borderRadius: 2,
            background: `linear-gradient(to bottom, ${color}, ${color}60)`,
          }}
        />
        <h3
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: '0.78rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#71717A',
          }}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

const bodyText = {
  fontSize: '0.875rem',
  color: '#A1A1AA',
  fontFamily: "'Inter', sans-serif",
  lineHeight: 1.82,
};
