import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, Star, GitFork, ExternalLink, ArrowUpRight, Code2 } from 'lucide-react';
import { personalInfo } from '../data/config';

// ─────────────────────────────────────────────────────────────
// REPO DATA — real repositories with accurate information.
// No invented stars, forks, or commit counts.
// Language and description come from what is actually built.
// ─────────────────────────────────────────────────────────────
const repos = [
  {
    name: 'asset-management',
    desc: 'Full-stack asset management platform with JWT auth, TOTP MFA, QR-code identification, and role-based access control.',
    lang: 'JavaScript',
    langColor: '#F7DF1E',
    tags: ['React', 'Node.js', 'MongoDB'],
    url: 'https://github.com/awnishkj/asset-management',
    featured: true,
  },
  {
    name: 'research-paper-summarizer',
    desc: 'AI-powered chatbot that summarises academic PDFs using LLMs and prompt engineering.',
    lang: 'Python',
    langColor: '#3776AB',
    tags: ['Generative AI', 'LLMs', 'NLP'],
    url: 'https://github.com/awnishkj/research-paper-summarizer',
    featured: false,
  },
  {
    name: 'the-birth-place-of-RAM',
    desc: 'Full-stack donation platform with form validation, Gmail-based acknowledgements, and 80%+ Jest test coverage.',
    lang: 'JavaScript',
    langColor: '#F7DF1E',
    tags: ['React', 'Node.js', 'Jest'],
    url: 'https://github.com/awnishkj/the-birth-place-of-RAM',
    featured: false,
  },
  {
    name: 'restaurant_management_project',
    desc: 'Django REST Framework backend for restaurant operations — products, orders, and user accounts.',
    lang: 'Python',
    langColor: '#3776AB',
    tags: ['Django', 'REST API', 'SQLite'],
    url: 'https://github.com/awnishkj/restaurant_management_project',
    featured: false,
  },
];

// ─────────────────────────────────────────────────────────────
// REPO CARD
// ─────────────────────────────────────────────────────────────
function RepoCard({ repo, index, inView }) {
  return (
    <motion.a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${repo.name} on GitHub`}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.2 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="github-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        padding: '20px 22px',
        background: 'rgba(14, 14, 20, 0.75)',
        border: repo.featured
          ? '1px solid rgba(139,92,246,0.3)'
          : '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        textDecoration: 'none',
        backdropFilter: 'blur(8px)',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(139,92,246,0.45)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = repo.featured
          ? 'rgba(139,92,246,0.3)'
          : 'rgba(255,255,255,0.07)';
      }}
    >
      {/* Featured accent line */}
      {repo.featured && (
        <div
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: 2,
            background: 'linear-gradient(90deg, #8B5CF6, #22D3EE, transparent)',
            borderRadius: '16px 16px 0 0',
          }}
        />
      )}

      {/* Ambient inner glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 20% 0%, rgba(139,92,246,0.06) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      {/* Header row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 8,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
              background: 'rgba(139,92,246,0.12)',
              border: '1px solid rgba(139,92,246,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#8B5CF6',
              flexShrink: 0,
            }}
          >
            <Code2 size={15} />
          </div>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '0.9rem',
              color: '#E4E4E7',
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
            }}
          >
            {repo.name}
          </span>
        </div>

        <ArrowUpRight
          size={15}
          color="#52525B"
          style={{ flexShrink: 0, marginTop: 2, transition: 'color 0.2s ease' }}
        />
      </div>

      {/* Description */}
      <p
        style={{
          fontSize: '0.8rem',
          color: '#71717A',
          fontFamily: "'Inter', sans-serif",
          lineHeight: 1.7,
          flex: 1,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {repo.desc}
      </p>

      {/* Footer row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Language dot */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: repo.langColor,
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: '0.72rem',
              color: '#71717A',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {repo.lang}
          </span>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {repo.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '0.65rem',
                padding: '2px 8px',
                borderRadius: 5,
                background: 'rgba(255,255,255,0.04)',
                color: '#52525B',
                fontFamily: 'monospace',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}

// ─────────────────────────────────────────────────────────────
// GITHUB STATS BAR (purely decorative — no invented numbers)
// ─────────────────────────────────────────────────────────────
function ProfileBanner({ inView }) {
  return (
    <motion.a
      href={personalInfo.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View GitHub profile"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 16,
        padding: '20px 28px',
        background: 'rgba(14,14,20,0.8)',
        border: '1px solid rgba(139,92,246,0.25)',
        borderRadius: 16,
        textDecoration: 'none',
        backdropFilter: 'blur(10px)',
        marginBottom: '2.5rem',
        transition: 'border-color 0.25s ease',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.5)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.25)'; }}
    >
      {/* Identity */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(34,211,238,0.15))',
            border: '1px solid rgba(139,92,246,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#8B5CF6',
            flexShrink: 0,
          }}
        >
          <Github size={22} />
        </div>
        <div>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '1rem',
              color: '#F5F5F7',
              marginBottom: 2,
            }}
          >
            @awnishkj
          </p>
          <p
            style={{
              fontSize: '0.75rem',
              color: '#52525B',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {personalInfo.github}
          </p>
        </div>
      </div>

      {/* CTA */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 18px',
          borderRadius: 10,
          background: 'rgba(139,92,246,0.1)',
          border: '1px solid rgba(139,92,246,0.3)',
          color: '#A78BFA',
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 600,
          fontSize: '0.82rem',
          transition: 'background 0.2s ease',
        }}
      >
        View Profile
        <ExternalLink size={13} />
      </div>
    </motion.a>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN SECTION
// ─────────────────────────────────────────────────────────────
export default function GitHubSection() {
  const sectionRef = useRef(null);
  const inView     = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="github"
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
          width: 400,
          height: 400,
          top: '10%',
          left: '-6%',
          background: 'radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 65%)',
        }}
      />
      <div
        className="ambient-blob"
        style={{
          width: 300,
          height: 300,
          bottom: '5%',
          right: '-4%',
          background: 'radial-gradient(ellipse, rgba(34,211,238,0.05) 0%, transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <div style={{ marginBottom: '3rem' }}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1rem' }}
          >
            07 / Open Source
          </motion.p>

          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: '1rem' }}
          >
            Code on
            <span
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {' '}GitHub.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: '0.95rem',
              color: '#71717A',
              fontFamily: "'Inter', sans-serif",
              maxWidth: 500,
              lineHeight: 1.75,
            }}
          >
            A selection of public repositories. Click any card to view the source code.
          </motion.p>
        </div>

        {/* ── GitHub profile banner ── */}
        <ProfileBanner inView={inView} />

        {/* ── Repo grid ── */}
        <div
          className="github-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
          }}
        >
          {repos.map((repo, i) => (
            <RepoCard key={repo.name} repo={repo} index={i} inView={inView} />
          ))}
        </div>

        {/* ── View all link ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          style={{ textAlign: 'center', marginTop: '2.5rem' }}
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 22px',
              borderRadius: 10,
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.09)',
              color: '#71717A',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: '0.85rem',
              textDecoration: 'none',
              transition: 'border-color 0.2s ease, color 0.2s ease, background 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(139,92,246,0.4)';
              e.currentTarget.style.color = '#A78BFA';
              e.currentTarget.style.background = 'rgba(139,92,246,0.06)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)';
              e.currentTarget.style.color = '#71717A';
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
            }}
          >
            <Github size={15} />
            View all repositories on GitHub
            <ArrowUpRight size={13} />
          </a>
        </motion.div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .github-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
