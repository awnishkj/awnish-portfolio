import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Code, Palette, Zap, Atom, Wind, Server, Globe, Database,
  GitBranch, Github, Code2, Triangle, Layers, Monitor, Package,
  Key, Lock, Shield, Users, CheckCircle, Send, Box,
  GitMerge, Share2, Link, Table2, GitPullRequest, Cloud,
  CloudLightning, MessageSquare, Brain, Bot, MousePointer2,
  Sparkles, Heart, RefreshCw, Gauge, Layout, Type, Terminal,
  Cylinder,
} from 'lucide-react';
import { skillCategories, coreStack } from '../data/skills';

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// ICON RESOLVER
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const ICON_MAP = {
  'atom':              <Atom size={16} />,
  'zap':               <Zap size={16} />,
  'type':              <Type size={16} />,
  'server':            <Server size={16} />,
  'layers':            <Layers size={16} />,
  'database':          <Database size={16} />,
  'terminal':          <Terminal size={16} />,
  'code':              <Code size={16} />,
  'palette':           <Palette size={16} />,
  'triangle':          <Triangle size={16} />,
  'git-merge':         <GitMerge size={16} />,
  'share-2':           <Share2 size={16} />,
  'wind':              <Wind size={16} />,
  'monitor':           <Monitor size={16} />,
  'package':           <Package size={16} />,
  'globe':             <Globe size={16} />,
  'layout':            <Layout size={16} />,
  'link':              <Link size={16} />,
  'table-2':           <Table2 size={16} />,
  'cylinder':          <Database size={16} />,
  'key':               <Key size={16} />,
  'lock':              <Lock size={16} />,
  'shield':            <Shield size={16} />,
  'users':             <Users size={16} />,
  'check-circle':      <CheckCircle size={16} />,
  'send':              <Send size={16} />,
  'git-branch':        <GitBranch size={16} />,
  'github':            <Github size={16} />,
  'code-2':            <Code2 size={16} />,
  'box':               <Box size={16} />,
  'git-pull-request':  <GitPullRequest size={16} />,
  'cloud':             <Cloud size={16} />,
  'cloud-lightning':   <CloudLightning size={16} />,
  'message-square':    <MessageSquare size={16} />,
  'brain':             <Brain size={16} />,
  'text':              <Code size={16} />,
  'bot':               <Bot size={16} />,
  'mouse-pointer-2':   <MousePointer2 size={16} />,
  'sparkles':          <Sparkles size={16} />,
  'heart':             <Heart size={16} />,
  'refresh-cw':        <RefreshCw size={16} />,
  'gauge':             <Gauge size={16} />,
};

function getIcon(name) {
  return ICON_MAP[name] || <Code size={16} />;
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// CORE STACK STRIP
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function CoreStackStrip({ inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{
        marginBottom: '4rem',
        background: '#14141B',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        padding: '20px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle ambient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 100%, rgba(139,92,246,0.06) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      {/* Label */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 18,
        }}
      >
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: '0.65rem',
            color: '#374151',
            letterSpacing: '0.12em',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
            padding: '3px 10px',
            borderRadius: 4,
          }}
        >
          STACK_OVERVIEW
        </span>
        <div
          style={{
            flex: 1,
            height: 1,
            background: 'linear-gradient(90deg, rgba(255,255,255,0.06), transparent)',
          }}
        />
      </div>

      {/* Core tech items */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {coreStack.map((tech, i) => (
          <CoreChip key={tech.name} tech={tech} delay={0.3 + i * 0.06} inView={inView} />
        ))}
      </div>
    </motion.div>
  );
}

function CoreChip({ tech, delay, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 12 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 14px',
        borderRadius: 10,
        background: hovered ? `${tech.color}12` : 'rgba(255,255,255,0.03)',
        border: `1px solid ${hovered ? tech.color + '45' : 'rgba(255,255,255,0.08)'}`,
        transition: 'all 0.22s ease',
        cursor: 'default',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hovered ? `0 6px 20px ${tech.color}18` : 'none',
      }}
    >
      <span
        style={{
          color: hovered ? tech.color : '#52525B',
          display: 'flex',
          transition: 'color 0.2s ease',
        }}
      >
        {getIcon(tech.icon)}
      </span>
      <span
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 600,
          fontSize: '0.82rem',
          color: hovered ? '#E4E4E7' : '#A1A1AA',
          transition: 'color 0.2s ease',
          whiteSpace: 'nowrap',
        }}
      >
        {tech.name}
      </span>
      {tech.note && (
        <span
          style={{
            fontSize: '0.6rem',
            padding: '1px 6px',
            borderRadius: 4,
            background: 'rgba(255,255,255,0.05)',
            color: '#52525B',
            fontFamily: 'monospace',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {tech.note}
        </span>
      )}
    </motion.div>
  );
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// SKILL PILL  (inside a category card)
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function SkillPill({ name, iconName, color, hovered: cardHovered }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        padding: '5px 10px',
        borderRadius: 7,
        background: cardHovered ? `${color}0A` : 'rgba(255,255,255,0.025)',
        border: `1px solid ${cardHovered ? color + '30' : 'rgba(255,255,255,0.05)'}`,
        transition: 'all 0.2s ease',
      }}
    >
      <span
        style={{
          color: cardHovered ? color : '#374151',
          display: 'flex',
          transition: 'color 0.2s ease',
          flexShrink: 0,
        }}
      >
        {getIcon(iconName)}
      </span>
      <span
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 500,
          fontSize: '0.76rem',
          color: cardHovered ? '#D1D5DB' : '#6B7280',
          transition: 'color 0.2s ease',
          whiteSpace: 'nowrap',
        }}
      >
        {name}
      </span>
    </div>
  );
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// CATEGORY CARD
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function CategoryCard({ cat, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? '#16161F' : '#14141B',
        border: `1px solid ${hovered ? cat.color + '40' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 16,
        padding: '22px 22px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        transition: 'background 0.25s ease, border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered
          ? `0 12px 40px rgba(0,0,0,0.35), 0 0 0 1px ${cat.color}22`
          : 'none',
        cursor: 'default',
        willChange: 'transform',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Hover ambient inside card */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 20% 0%, ${cat.color}08 0%, transparent 60%)`,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
          pointerEvents: 'none',
        }}
      />

      {/* Card header */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}
        >
          {/* Number */}
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: '0.65rem',
              color: cat.color,
              opacity: 0.5,
              letterSpacing: '0.08em',
            }}
          >
            {cat.num}
          </span>

          {/* Accent dot */}
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: cat.color,
              boxShadow: hovered ? `0 0 10px ${cat.color}` : 'none',
              transition: 'box-shadow 0.25s ease',
              display: 'inline-block',
            }}
          />
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: '0.95rem',
            color: '#F5F5F7',
            letterSpacing: '-0.01em',
            marginBottom: 4,
          }}
        >
          {cat.label}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: '0.75rem',
            color: '#52525B',
            fontFamily: "'Inter', sans-serif",
            lineHeight: 1.5,
          }}
        >
          {cat.desc}
        </p>
      </div>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background: hovered
            ? `linear-gradient(90deg, ${cat.color}30, transparent)`
            : 'rgba(255,255,255,0.05)',
          transition: 'background 0.3s ease',
          position: 'relative',
          zIndex: 1,
        }}
      />

      {/* Skill pills */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 6,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {cat.skills.map((skill) => (
          <SkillPill
            key={skill.name}
            name={skill.name}
            iconName={skill.icon}
            color={cat.color}
            hovered={hovered}
          />
        ))}
      </div>
    </motion.div>
  );
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// MAIN SECTION
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function Skills() {
  const sectionRef = useRef(null);
  const inView     = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="skills"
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
          left: '-8%',
          background: 'radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 65%)',
        }}
      />
      <div
        className="ambient-blob"
        style={{
          width: 350,
          height: 350,
          bottom: '5%',
          right: '-5%',
          background: 'radial-gradient(ellipse, rgba(34,211,238,0.05) 0%, transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">

        {/* â”€â”€ Section header â”€â”€ */}
        <div style={{ marginBottom: '3.5rem' }}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1rem' }}
          >
            02 / Technical Arsenal
          </motion.p>

          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: '1rem' }}
          >
            Technologies I{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #6366F1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              work with.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: '0.95rem',
              color: '#52525B',
              fontFamily: "'Inter', sans-serif",
              maxWidth: 560,
              lineHeight: 1.75,
            }}
          >
            The tools, technologies, and concepts I use to build modern digital experiences.
          </motion.p>
        </div>

        {/* â”€â”€ Core stack strip â”€â”€ */}
        <CoreStackStrip inView={inView} />

        {/* â”€â”€ Category cards grid â”€â”€ */}
        <div
          className="skills-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
          }}
        >
          {skillCategories.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} index={i} />
          ))}
        </div>

      </div>

      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 1024px) {
          .skills-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
