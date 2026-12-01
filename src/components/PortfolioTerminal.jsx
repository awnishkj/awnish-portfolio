import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, Minus, ChevronRight } from 'lucide-react';
import { personalInfo } from '../data/config';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';

// ─────────────────────────────────────────────────────────────
// COMMAND REGISTRY
// Each command returns an array of output line objects:
//   { text, type }
//   type: 'output' | 'success' | 'error' | 'info' | 'link' | 'blank'
// ─────────────────────────────────────────────────────────────

const COMMANDS = {
  help: () => [
    { text: 'Available commands:', type: 'info' },
    { text: '', type: 'blank' },
    { text: '  help       — Show this help message', type: 'output' },
    { text: '  about      — Professional introduction', type: 'output' },
    { text: '  skills     — Technical skill categories', type: 'output' },
    { text: '  projects   — Featured projects list', type: 'output' },
    { text: '  journey    — Experience & education summary', type: 'output' },
    { text: '  resume     — Resume PDF links', type: 'output' },
    { text: '  contact    — Contact information', type: 'output' },
    { text: '  clear      — Clear the terminal', type: 'output' },
    { text: '', type: 'blank' },
    { text: 'Tip: Use ↑ / ↓ arrows to navigate command history.', type: 'info' },
  ],

  about: () => [
    { text: 'Awnish Kumar Jaiswal', type: 'success' },
    { text: 'Full Stack Web Developer', type: 'info' },
    { text: '', type: 'blank' },
    { text: 'I build modern full-stack web applications using the MERN stack,', type: 'output' },
    { text: 'with a focus on security, clean architecture, and user experience.', type: 'output' },
    { text: '', type: 'blank' },
    { text: 'Currently pursuing B.Tech in Information Technology at', type: 'output' },
    { text: 'Dr. Ram Manohar Lohia Avadh University (Expected 2027).', type: 'output' },
    { text: '', type: 'blank' },
    { text: `Status: ${personalInfo.availabilityText}`, type: 'success' },
  ],

  skills: () => {
    const lines = [
      { text: 'Technical Skills by Category:', type: 'info' },
      { text: '', type: 'blank' },
    ];
    skillCategories.forEach((cat) => {
      lines.push({ text: `  [${cat.num}] ${cat.label}`, type: 'success' });
      lines.push({
        text: `       ${cat.skills.map((s) => s.name).join(' · ')}`,
        type: 'output',
      });
    });
    return lines;
  },

  projects: () => {
    const lines = [
      { text: 'Featured Projects:', type: 'info' },
      { text: '', type: 'blank' },
    ];
    projects.forEach((p) => {
      lines.push({ text: `  ${p.id}  ${p.title}`, type: 'success' });
      lines.push({ text: `       ${p.subtitle}`, type: 'output' });
      lines.push({ text: `       Stack: ${p.tags.slice(0, 4).join(', ')}`, type: 'output' });
      if (p.githubUrl && p.githubUrl !== '#') {
        lines.push({ text: `       GitHub: ${p.githubUrl}`, type: 'link', href: p.githubUrl });
      }
      lines.push({ text: '', type: 'blank' });
    });
    lines.push({ text: "Type 'clear' to reset. Scroll the page to visit Projects section.", type: 'info' });
    return lines;
  },

  journey: () => [
    { text: 'Experience & Education:', type: 'info' },
    { text: '', type: 'blank' },
    { text: '  NTPC Rihand  |  Vocational Trainee', type: 'success' },
    { text: '  June 2026 – July 2026  |  Industrial Training', type: 'output' },
    { text: '  Built AssetTrack: full-stack MERN asset management platform.', type: 'output' },
    { text: '', type: 'blank' },
    { text: '  IBM Developer Skills Network  |  Virtual Intern — Generative AI', type: 'success' },
    { text: '  June 2026 – August 2026  |  IBM PBEL Program', type: 'output' },
    { text: '  LLMs, Prompt Engineering, NLP, Conversational AI.', type: 'output' },
    { text: '', type: 'blank' },
    { text: '  CodSoft  |  Web Development Virtual Internship', type: 'success' },
    { text: '  Frontend projects: Calculator, Portfolio, Landing Page.', type: 'output' },
    { text: '', type: 'blank' },
    { text: '  Education:', type: 'info' },
    { text: '  B.Tech — Information Technology', type: 'success' },
    { text: '  Dr. RML Avadh University, UP  |  Expected July 2027  |  GPA 3.5/4.0', type: 'output' },
  ],

  resume: () => [
    { text: 'Resume:', type: 'info' },
    { text: '', type: 'blank' },
    { text: '  View online →', type: 'link', href: '/Awnish-Kumar-Jaiswal-Resume.pdf' },
    { text: '  Download →', type: 'link', href: '/Awnish-Kumar-Jaiswal-Resume.pdf', download: true },
    { text: '', type: 'blank' },
    { text: "Scroll the page to visit the Resume section for a full preview.", type: 'info' },
  ],

  contact: () => [
    { text: 'Contact Information:', type: 'info' },
    { text: '', type: 'blank' },
    { text: `  Email    →  ${personalInfo.email}`, type: 'output' },
    { text: `  GitHub   →  ${personalInfo.github}`, type: 'link', href: personalInfo.github },
    { text: `  LinkedIn →  ${personalInfo.linkedin}`, type: 'link', href: personalInfo.linkedin },
    { text: '', type: 'blank' },
    { text: `  Status: ${personalInfo.availabilityText}`, type: 'success' },
  ],
};

// ─────────────────────────────────────────────────────────────
// BOOT SEQUENCE (shown on first open)
// ─────────────────────────────────────────────────────────────
const BOOT_LINES = [
  { text: 'Portfolio OS v2.0 — initializing...', type: 'info' },
  { text: `Welcome, ${personalInfo.name}`, type: 'success' },
  { text: '', type: 'blank' },
  { text: "Type 'help' to see available commands.", type: 'output' },
];

// ─────────────────────────────────────────────────────────────
// OUTPUT LINE RENDERER
// ─────────────────────────────────────────────────────────────
function OutputLine({ line }) {
  const colors = {
    output:  '#A1A1AA',
    success: '#86EFAC',
    error:   '#FCA5A5',
    info:    '#93C5FD',
    link:    '#67E8F9',
    blank:   'transparent',
  };

  if (line.type === 'blank') {
    return <div style={{ height: '0.6em' }} />;
  }

  if (line.type === 'link') {
    return (
      <div style={{ fontFamily: 'monospace', fontSize: '0.78rem', lineHeight: 1.7 }}>
        <a
          href={line.href}
          target={line.download ? undefined : '_blank'}
          rel="noopener noreferrer"
          download={line.download ? 'Awnish-Kumar-Jaiswal-Resume.pdf' : undefined}
          style={{
            color: colors.link,
            textDecoration: 'underline',
            textDecorationColor: 'rgba(103,232,249,0.4)',
            textUnderlineOffset: 3,
          }}
        >
          {line.text}
        </a>
      </div>
    );
  }

  return (
    <div
      style={{
        fontFamily: 'monospace',
        fontSize: '0.78rem',
        lineHeight: 1.7,
        color: colors[line.type] || colors.output,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
      }}
    >
      {line.text}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TERMINAL PANEL
// ─────────────────────────────────────────────────────────────
function TerminalPanel({ onClose }) {
  const [history, setHistory]     = useState(BOOT_LINES);
  const [input, setInput]         = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [histIdx, setHistIdx]     = useState(-1);
  const bottomRef  = useRef(null);
  const inputRef   = useRef(null);

  // Scroll to bottom when output grows
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Focus input on open
  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 120);
  }, []);

  // Escape closes
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const runCommand = useCallback((raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    // Add to command history
    setCmdHistory((prev) => [cmd, ...prev.slice(0, 49)]);
    setHistIdx(-1);

    // Echo the command
    const echo = { text: `$ ${cmd}`, type: 'info' };

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const handler = COMMANDS[cmd];
    if (handler) {
      setHistory((prev) => [...prev, echo, ...handler()]);
    } else {
      setHistory((prev) => [
        ...prev,
        echo,
        { text: `Command not found: '${cmd}'. Type 'help' for available commands.`, type: 'error' },
      ]);
    }
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHistIdx((i) => {
        const next = Math.min(i + 1, cmdHistory.length - 1);
        setInput(cmdHistory[next] ?? '');
        return next;
      });
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHistIdx((i) => {
        const next = Math.max(i - 1, -1);
        setInput(next === -1 ? '' : (cmdHistory[next] ?? ''));
        return next;
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        bottom: 80,
        right: 24,
        zIndex: 1500,
        width: 'min(560px, calc(100vw - 32px))',
        height: 'min(420px, 60vh)',
        background: 'rgba(8, 8, 14, 0.96)',
        border: '1px solid rgba(139,92,246,0.35)',
        borderRadius: 16,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(139,92,246,0.15), 0 0 40px rgba(139,92,246,0.08)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Scan line */}
      <div className="scanline" />

      {/* Title bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 14px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(139,92,246,0.06)',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Traffic lights */}
          <div style={{ display: 'flex', gap: 6 }}>
            {['#FF5F57', '#FFBD2E', '#28C840'].map((c) => (
              <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: c, opacity: 0.85 }} />
            ))}
          </div>
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: '0.72rem',
              color: '#8B5CF6',
              letterSpacing: '0.04em',
            }}
          >
            awnish@portfolio:~
          </span>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button
            onClick={() => setHistory([])}
            aria-label="Clear terminal"
            title="Clear"
            style={btnStyle}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            <Minus size={12} />
          </button>
          <button
            onClick={onClose}
            aria-label="Close terminal"
            title="Close (Esc)"
            style={btnStyle}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,80,80,0.15)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            <X size={12} />
          </button>
        </div>
      </div>

      {/* Output area */}
      <div
        className="terminal-scroll"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px 16px 4px',
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
        }}
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((line, i) => (
          <OutputLine key={i} line={line} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 14px 10px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          background: 'rgba(0,0,0,0.3)',
          flexShrink: 0,
        }}
      >
        <ChevronRight size={13} color="#8B5CF6" style={{ flexShrink: 0 }} />
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal input"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="type a command..."
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            color: '#E4E4E7',
            caretColor: '#8B5CF6',
          }}
        />
      </div>
    </motion.div>
  );
}

const btnStyle = {
  width: 26,
  height: 26,
  borderRadius: 6,
  background: 'transparent',
  border: 'none',
  color: '#71717A',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'background 0.15s ease',
};

// ─────────────────────────────────────────────────────────────
// FLOATING LAUNCHER BUTTON  +  PORTAL
// ─────────────────────────────────────────────────────────────
export default function PortfolioTerminal() {
  const [open, setOpen] = useState(false);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Don't render on touch-only devices (terminal UX requires keyboard)
  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
  if (isTouch) return null;

  return (
    <>
      {/* Launcher FAB */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close terminal' : 'Open portfolio terminal'}
        title={open ? 'Close terminal (Esc)' : 'Open terminal'}
        whileHover={reduced ? {} : { scale: 1.08, y: -2 }}
        whileTap={reduced ? {} : { scale: 0.94 }}
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1400,
          width: 48,
          height: 48,
          borderRadius: 14,
          background: open
            ? 'linear-gradient(135deg, #6366F1, #8B5CF6)'
            : 'rgba(14,14,20,0.9)',
          border: `1px solid ${open ? 'rgba(139,92,246,0.6)' : 'rgba(139,92,246,0.35)'}`,
          color: open ? '#fff' : '#8B5CF6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: open
            ? '0 0 24px rgba(139,92,246,0.5), 0 8px 24px rgba(0,0,0,0.4)'
            : '0 4px 20px rgba(0,0,0,0.4), 0 0 12px rgba(139,92,246,0.15)',
          backdropFilter: 'blur(12px)',
          transition: 'background 0.25s ease, border-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={open ? 'x' : 't'}
            initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
            transition={{ duration: 0.18 }}
            style={{ display: 'flex' }}
          >
            {open ? <X size={18} /> : <Terminal size={18} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* Terminal panel */}
      <AnimatePresence>
        {open && <TerminalPanel key="terminal" onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
