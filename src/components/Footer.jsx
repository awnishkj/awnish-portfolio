import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/config';

export default function Footer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      style={{
        background: 'transparent',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '32px 0',
        position: 'relative',
      }}
    >
      <div
        className="max-w-7xl mx-auto px-6"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 20,
        }}
      >
        {/* Left — name + tagline */}
        <div>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '0.95rem',
              color: '#F5F5F7',
              letterSpacing: '-0.01em',
              marginBottom: 3,
            }}
          >
            AJ<span style={{ color: '#8B5CF6' }}>.</span>
          </p>
          <p
            style={{
              fontSize: '0.75rem',
              color: '#374151',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Designed &amp; built by{' '}
            <span style={{ color: '#52525B' }}>{personalInfo.name}</span>
          </p>
        </div>

        {/* Centre — social icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {[
            { href: personalInfo.github,            icon: <Github size={15} />,   label: 'GitHub'   },
            { href: personalInfo.linkedin,          icon: <Linkedin size={15} />, label: 'LinkedIn' },
            { href: `mailto:${personalInfo.email}`, icon: <Mail size={15} />,     label: 'Email'    },
          ].map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target={label !== 'Email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#52525B',
                border: '1px solid rgba(255,255,255,0.06)',
                background: 'rgba(255,255,255,0.02)',
                textDecoration: 'none',
                transition: 'color 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#8B5CF6';
                e.currentTarget.style.borderColor = 'rgba(139,92,246,0.35)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#52525B';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {icon}
            </a>
          ))}
        </div>

        {/* Right — copyright + back to top */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <p style={{ fontSize: '0.75rem', color: '#374151', fontFamily: "'Inter', sans-serif" }}>
            © 2026
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className={`scroll-top-btn ${visible ? 'visible' : 'hidden'}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.75rem',
              color: '#6B7280',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              background: 'rgba(139,92,246,0.06)',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: 8,
              padding: '5px 12px',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#A78BFA';
              e.currentTarget.style.borderColor = 'rgba(139,92,246,0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#6B7280';
              e.currentTarget.style.borderColor = 'rgba(139,92,246,0.2)';
            }}
          >
            <ArrowUp size={12} />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
