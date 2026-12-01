import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

const LINES = [
  { text: '> initializing portfolio...',         type: 'cmd',     delay: 0    },
  { text: '> loading developer profile...',      type: 'cmd',     delay: 520  },
  { text: '> exploring technologies...',         type: 'cmd',     delay: 1080 },
  { text: '',                                     type: 'blank',   delay: 1480 },
  { text: 'const awnish = {',                    type: 'code',    delay: 1680 },
  { text: '  role: "Developer",',                type: 'code',    delay: 1980 },
  { text: '  focus: ["Web","AI","Software"],',   type: 'code',    delay: 2300 },
  { text: '  status: "Open to opportunities"',   type: 'code',    delay: 2660 },
  { text: '};',                                   type: 'code',    delay: 2940 },
  { text: '',                                     type: 'blank',   delay: 3180 },
  { text: '> projects loaded successfully ✓',    type: 'success', delay: 3380 },
  { text: '> status: ready to build 🚀',         type: 'success', delay: 3740 },
];

function TypeLine({ text, type }) {
  const [shown, setShown] = useState('');
  const [done,  setDone]  = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (text === '') { setDone(true); return; }
    let idx = 0;
    const speed = type === 'code' ? 16 : 24;
    const tick = () => {
      idx++;
      setShown(text.slice(0, idx));
      if (idx < text.length) {
        timer.current = setTimeout(tick, speed);
      } else {
        setDone(true);
      }
    };
    timer.current = setTimeout(tick, speed);
    return () => clearTimeout(timer.current);
  }, [text, type]);

  const color =
    type === 'success' ? '#86EFAC' :
    type === 'cmd'     ? '#94A3B8' :
    type === 'blank'   ? 'transparent' :
    '#D1D5DB';

  if (type === 'code') {
    const hl = shown
      .replace(/^(const|let|var)\b/, '<span style="color:#C084FC">$1</span>')
      .replace(/"([^"]*)"/g, '<span style="color:#86EFAC">"$1"</span>')
      .replace(/(\[.*?\])/g, '<span style="color:#FCD34D">$1</span>')
      .replace(/^(\s+)(\w+)(:)/, '$1<span style="color:#93C5FD">$2</span><span style="color:#94A3B8">$3</span>');
    return (
      <div style={{ fontFamily: 'monospace', fontSize: '0.74rem', lineHeight: 1.9, color, minHeight: '1.4em', whiteSpace: 'pre' }}>
        <span dangerouslySetInnerHTML={{ __html: hl }} />
        {!done && <span className="cursor-blink" style={{ color: '#8B5CF6' }}>▋</span>}
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'monospace', fontSize: '0.74rem', lineHeight: 1.9, color, minHeight: '1.4em', whiteSpace: 'pre' }}>
      {shown}
      {!done && text !== '' && <span className="cursor-blink" style={{ color: '#8B5CF6' }}>▋</span>}
    </div>
  );
}

export default function AnimatedTerminal({ autoStart = true }) {
  const [active, setActive] = useState([]);
  const ref = useRef(null);

  useEffect(() => {
    if (!autoStart) {
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { start(); obs.disconnect(); }
      }, { threshold: 0.3 });
      if (ref.current) obs.observe(ref.current);
      return () => obs.disconnect();
    }
    const timers = LINES.map((l, i) =>
      setTimeout(() => setActive((prev) => [...prev, i]), l.delay + 400)
    );
    return () => timers.forEach(clearTimeout);
  }, [autoStart]);

  const start = () => {
    LINES.forEach((l, i) => setTimeout(() => setActive((prev) => [...prev, i]), l.delay + 400));
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="float-card"
      style={{
        position: 'relative',
        background: '#0D0D12',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 14,
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,92,246,0.08)',
        width: '100%',
        maxWidth: 400,
      }}
    >
      <div className="scanline" />

      {/* Title bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.015)' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['#FF5F57', '#FFBD2E', '#28C840'].map((c) => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: c, opacity: 0.85 }} />
          ))}
        </div>
        <span style={{ flex: 1, textAlign: 'center', fontSize: '0.65rem', color: '#374151', fontFamily: 'monospace' }}>
          terminal — bash
        </span>
        <div style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#22C55E', boxShadow: '0 0 6px #22C55E' }} />
      </div>

      {/* Body */}
      <div style={{ padding: '12px 14px 14px', minHeight: 220, background: 'linear-gradient(180deg,#0D0D12,#0A0A0F)' }}>
        {LINES.map((line, i) =>
          active.includes(i) ? (
            <TypeLine key={i} text={line.text} type={line.type} />
          ) : null
        )}
      </div>

      {/* Status bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '5px 14px', borderTop: '1px solid rgba(255,255,255,0.04)', background: 'rgba(139,92,246,0.06)' }}>
        <span style={{ fontSize: '0.6rem', color: '#374151', fontFamily: 'monospace' }}>~/awnish-portfolio</span>
        <span style={{ fontSize: '0.6rem', color: '#374151', fontFamily: 'monospace' }}>node v20</span>
      </div>
    </motion.div>
  );
}
