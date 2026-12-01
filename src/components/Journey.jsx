import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Briefcase, Monitor, Cpu, GraduationCap, Award, ChevronDown } from 'lucide-react';

// ─────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────
const experiences = [
  {
    id: 1,
    org: 'NTPC Rihand',
    title: 'Vocational Trainee',
    period: 'June 2026 – July 2026',
    category: 'Industrial Training',
    description:
      'Completed a vocational training program focused on full-stack software development, security, and authentication systems. Designed and built AssetTrack — a full-stack asset management platform using React.js, Node.js, Express.js, and MongoDB. Implemented JWT authentication, TOTP-based MFA, and role-based access control for Admin, Manager, and User roles. Worked with deployment technologies including Vercel, Render, and MongoDB Atlas.',
    tags: ['Full Stack Development', 'React', 'Node.js', 'Authentication', 'MongoDB', 'Security'],
    icon: <Briefcase size={18} />,
    color: '#8B5CF6',
    side: 'left',
  },
  {
    id: 2,
    org: 'IBM Developer Skills Network / IBM MOOC',
    title: 'Virtual Intern — Generative AI',
    period: 'June 2026 – August 2026',
    category: 'Virtual Internship',
    description:
      'Completed a Generative AI virtual internship through the IBM PBEL program. Gained practical experience with Large Language Models, prompt engineering, NLP, and conversational AI. Built a Research Paper Summarizer AI Chatbot and applied prompt engineering and text summarization techniques to improve the accuracy and relevance of generated responses.',
    tags: ['Generative AI', 'LLMs', 'Prompt Engineering', 'NLP', 'Conversational AI'],
    icon: <Cpu size={18} />,
    color: '#22D3EE',
    side: 'right',
  },
  {
    id: 3,
    org: 'CodSoft',
    title: 'Web Development Virtual Internship',
    period: null,
    category: 'Virtual Internship',
    description:
      'Completed frontend development internship tasks involving the development of a calculator, personal portfolio, and landing page using HTML, CSS, and JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Frontend Development'],
    icon: <Monitor size={18} />,
    color: '#6366F1',
    side: 'left',
  },
];

const education = {
  id: 'edu',
  org: 'Dr. Ram Manohar Lohia Avadh University, Uttar Pradesh',
  title: 'Bachelor of Technology — Information Technology',
  period: 'Expected July 2027',
  gpa: '3.5 / 4.0',
  coursework: ['Data Structures', 'Web Technologies', 'Database Management', 'Software Engineering'],
  color: '#A78BFA',
};

const certifications = [
  { id: 'c1', title: 'Smart India Hackathon',       detail: 'Round 1 & 2 Participant — Appreciation Certificate', icon: '🏆', color: '#F59E0B' },
  { id: 'c2', title: 'Vocational Trainee Certificate', detail: 'NTPC Rihand Super Thermal Power Station',           icon: '🏭', color: '#8B5CF6' },
  { id: 'c3', title: 'IBM PBEL — Generative AI',     detail: 'Virtual Internship Completion Certificate',          icon: '🤖', color: '#22D3EE' },
  { id: 'c4', title: 'CodSoft Web Development',      detail: 'Participation Certificate',                          icon: '💻', color: '#6366F1' },
  { id: 'c5', title: 'CDO Intern Participation',     detail: 'Chief Development Office, Ayodhya',                  icon: '🏛️', color: '#10B981' },
  { id: 'c6', title: 'Olympiad Participation',       detail: 'Participation Certificate',                          icon: '🎖️', color: '#A78BFA' },
];

// ─────────────────────────────────────────────────────────────
// ENTRY CARD — expandable
// ─────────────────────────────────────────────────────────────
function EntryCard({ exp }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      whileHover={{ borderColor: `${exp.color}38` }}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      style={{
        background: 'rgba(20,20,27,0.85)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        padding: '22px 24px',
        maxWidth: 440,
        width: '100%',
        willChange: 'transform',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Category + period */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
        <span
          style={{
            fontSize: '0.63rem', padding: '3px 10px', borderRadius: 20,
            background: `${exp.color}14`, color: exp.color,
            fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            border: `1px solid ${exp.color}25`,
          }}
        >
          {exp.category}
        </span>
        {exp.period && (
          <span style={{ fontSize: '0.63rem', color: '#52525B', fontFamily: 'monospace' }}>
            {exp.period}
          </span>
        )}
      </div>

      {/* Org */}
      <p style={{ fontSize: '0.72rem', color: exp.color, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, marginBottom: 4, opacity: 0.85 }}>
        {exp.org}
      </p>

      {/* Title */}
      <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.05rem', color: '#F5F5F7', letterSpacing: '-0.01em', lineHeight: 1.3, marginBottom: 12 }}>
        {exp.title}
      </h3>

      {/* Tags — always visible */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        {exp.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: '0.66rem', padding: '3px 9px', borderRadius: 6,
              background: 'rgba(255,255,255,0.03)', color: '#52525B',
              fontFamily: 'monospace', border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-label={expanded ? 'Show less' : 'Show more details'}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          fontSize: '0.72rem', fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 600, color: exp.color,
          background: 'none', border: 'none', cursor: 'pointer',
          padding: '2px 0', opacity: 0.8, transition: 'opacity 0.2s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.8'; }}
      >
        {expanded ? 'Show less' : 'Show details'}
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          style={{ display: 'flex' }}
        >
          <ChevronDown size={13} />
        </motion.span>
      </button>

      {/* Expandable description */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="desc"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p
              style={{
                fontSize: '0.865rem', color: '#71717A',
                fontFamily: "'Inter', sans-serif", lineHeight: 1.82,
                marginTop: 12, borderTop: '1px solid rgba(255,255,255,0.05)',
                paddingTop: 12,
              }}
            >
              {exp.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// DESKTOP TIMELINE ENTRY
// ─────────────────────────────────────────────────────────────
function TimelineEntry({ exp, index, total, nextColor }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      style={{ display: 'grid', gridTemplateColumns: '1fr 56px 1fr', alignItems: 'start' }}
    >
      {/* Left slot */}
      <motion.div
        initial={{ opacity: 0, x: -32 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.65, delay: index * 0.1 + 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ paddingRight: 28, paddingBottom: 48, display: 'flex', justifyContent: 'flex-end' }}
      >
        {exp.side === 'left' && <EntryCard exp={exp} />}
      </motion.div>

      {/* Centre — dot + line */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.1, type: 'spring', stiffness: 300 }}
          style={{
            width: 46, height: 46, borderRadius: '50%',
            background: '#14141B', border: `2px solid ${exp.color}`,
            boxShadow: `0 0 20px ${exp.color}55, 0 0 40px ${exp.color}20`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: exp.color, flexShrink: 0, zIndex: 1,
          }}
        >
          {exp.icon}
        </motion.div>

        {index < total - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
            style={{
              width: 2, flex: 1, minHeight: 60,
              background: `linear-gradient(to bottom, ${exp.color}60, ${nextColor}30)`,
              marginTop: 4, transformOrigin: 'top',
            }}
          />
        )}
      </div>

      {/* Right slot */}
      <motion.div
        initial={{ opacity: 0, x: 32 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.65, delay: index * 0.1 + 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ paddingLeft: 28, paddingBottom: 48 }}
      >
        {exp.side === 'right' && <EntryCard exp={exp} />}
      </motion.div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// MOBILE TIMELINE ENTRY
// ─────────────────────────────────────────────────────────────
function MobileEntry({ exp, index, total }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: 'flex', gap: 18, paddingBottom: index < total - 1 ? 36 : 0 }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div
          style={{
            width: 40, height: 40, borderRadius: '50%',
            background: '#14141B', border: `2px solid ${exp.color}`,
            boxShadow: `0 0 16px ${exp.color}45`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: exp.color,
          }}
        >
          {exp.icon}
        </div>
        {index < total - 1 && (
          <div
            style={{
              width: 2, flex: 1, minHeight: 36,
              background: `linear-gradient(to bottom, ${exp.color}50, transparent)`,
              marginTop: 4,
            }}
          />
        )}
      </div>
      <div style={{ flex: 1, paddingBottom: 8 }}>
        <EntryCard exp={exp} />
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// EDUCATION CARD
// ─────────────────────────────────────────────────────────────
function EducationCard() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ maxWidth: 760, margin: '0 auto', marginTop: 8 }}
    >
      <motion.div
        whileHover={{ borderColor: `${education.color}38`, y: -3 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
        style={{
          background: '#14141B',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 16,
          padding: '28px 32px',
          display: 'flex',
          gap: 24,
          alignItems: 'flex-start',
          willChange: 'transform',
        }}
      >
        {/* Icon */}
        <div
          style={{
            width: 46, height: 46, borderRadius: '50%',
            background: '#1E1830', border: `2px solid ${education.color}`,
            boxShadow: `0 0 20px ${education.color}50`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: education.color, flexShrink: 0, marginTop: 2,
          }}
        >
          <GraduationCap size={18} />
        </div>

        <div style={{ flex: 1 }}>
          {/* Badge + period */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span
              style={{
                fontSize: '0.63rem', padding: '3px 10px', borderRadius: 20,
                background: `${education.color}14`, color: education.color,
                fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                border: `1px solid ${education.color}25`,
              }}
            >
              Education
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: '0.63rem', color: '#52525B', fontFamily: 'monospace' }}>
                {education.period}
              </span>
              <span
                style={{
                  fontSize: '0.63rem', padding: '3px 10px', borderRadius: 20,
                  background: 'rgba(34,197,94,0.1)', color: '#22C55E',
                  fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
                  border: '1px solid rgba(34,197,94,0.2)',
                }}
              >
                GPA: {education.gpa}
              </span>
            </div>
          </div>

          {/* Institution */}
          <p style={{ fontSize: '0.72rem', color: education.color, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, marginBottom: 4, opacity: 0.85 }}>
            {education.org}
          </p>

          {/* Degree */}
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.05rem', color: '#F5F5F7', letterSpacing: '-0.01em', marginBottom: 14, lineHeight: 1.3 }}>
            {education.title}
          </h3>

          {/* Coursework */}
          <div>
            <p style={{ fontSize: '0.68rem', color: '#52525B', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
              Relevant Coursework
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {education.coursework.map((c) => (
                <span
                  key={c}
                  style={{
                    fontSize: '0.68rem', padding: '3px 10px', borderRadius: 6,
                    background: 'rgba(255,255,255,0.03)', color: '#71717A',
                    fontFamily: 'monospace', border: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// CERTIFICATION CARD
// ─────────────────────────────────────────────────────────────
function CertificationCard({ cert, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: '#14141B',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 12,
        padding: '16px 18px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        transition: 'border-color 0.25s ease, transform 0.25s ease',
        willChange: 'transform',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${cert.color}40`;
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div
        style={{
          width: 36, height: 36, borderRadius: 10,
          background: `${cert.color}14`, border: `1px solid ${cert.color}28`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1rem', flexShrink: 0,
        }}
      >
        {cert.icon}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#E4E4E7', marginBottom: 3, lineHeight: 1.3 }}>
          {cert.title}
        </p>
        <p style={{ fontSize: '0.75rem', color: '#52525B', fontFamily: "'Inter', sans-serif", lineHeight: 1.5 }}>
          {cert.detail}
        </p>
      </div>
      <div
        style={{
          width: 6, height: 6, borderRadius: '50%',
          background: cert.color, boxShadow: `0 0 8px ${cert.color}`,
          flexShrink: 0, marginTop: 6,
        }}
      />
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// SUB-LABEL DIVIDER
// ─────────────────────────────────────────────────────────────
function SubLabel({ children, inView, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '2.5rem' }}
    >
      <span
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700, fontSize: '0.72rem',
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: '#52525B',
        }}
      >
        {children}
      </span>
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, rgba(255,255,255,0.08), transparent)' }} />
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────
export default function Journey() {
  const sectionRef = useRef(null);
  const certRef    = useRef(null);
  const inView     = useInView(sectionRef, { once: true, margin: '-80px' });
  const certInView = useInView(certRef, { once: true, margin: '-60px' });

  return (
    <section
      id="journey"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 10vw, 140px) 0',
        background: 'transparent',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="ambient-blob" style={{ width: 400, height: 400, top: '10%', right: '-5%', background: 'radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 65%)' }} />
      <div className="ambient-blob" style={{ width: 300, height: 300, bottom: '5%', left: '-3%', background: 'radial-gradient(ellipse, rgba(34,211,238,0.05) 0%, transparent 65%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div style={{ marginBottom: '5rem', textAlign: 'center' }}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1rem' }}
          >
            04 / Experience &amp; Education
          </motion.p>
          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            My journey
            <br />
            <span style={{ background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              so far.
            </span>
          </motion.h2>
        </div>

        {/* Experience */}
        <SubLabel inView={inView} delay={0.2}>Experience</SubLabel>

        <div className="timeline-desktop" style={{ maxWidth: 960, margin: '0 auto' }}>
          {experiences.map((exp, i) => (
            <TimelineEntry
              key={exp.id}
              exp={exp}
              index={i}
              total={experiences.length}
              nextColor={i < experiences.length - 1 ? experiences[i + 1].color : exp.color}
            />
          ))}
        </div>

        <div className="timeline-mobile" style={{ display: 'none', maxWidth: 600, margin: '0 auto' }}>
          {experiences.map((exp, i) => (
            <MobileEntry key={exp.id} exp={exp} index={i} total={experiences.length} />
          ))}
        </div>

        {/* Education */}
        <div style={{ marginTop: '1rem' }}>
          <SubLabel inView={inView} delay={0.3}>Education</SubLabel>
          <EducationCard />
        </div>

        {/* Certifications */}
        <div ref={certRef} style={{ marginTop: 'clamp(48px, 6vw, 80px)' }}>
          <SubLabel inView={certInView} delay={0}>
            Certifications &amp; Achievements
          </SubLabel>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={certInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.75rem' }}
          >
            <Award size={18} color="#A78BFA" />
            <p style={{ fontSize: '0.875rem', color: '#52525B', fontFamily: "'Inter', sans-serif" }}>
              Recognition and participation across hackathons, internships, and programs.
            </p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '0.875rem' }}>
            {certifications.map((cert, i) => (
              <CertificationCard key={cert.id} cert={cert} index={i} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-desktop { display: none !important; }
          .timeline-mobile  { display: block !important; }
        }
      `}</style>
    </section>
  );
}
