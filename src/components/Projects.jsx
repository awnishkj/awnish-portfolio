import { useRef, useCallback, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight, QrCode, FileText, ShoppingBag, Heart, BookOpen } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectModal from './ProjectModal';

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// PROJECT VISUALS
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function AssetTrackVisual() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#0A0A0F',
        borderRadius: 12,
        padding: 18,
        display: 'flex',
        flexDirection: 'column',
        gap: 11,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#8B5CF6',
              boxShadow: '0 0 8px #8B5CF6',
            }}
          />
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '0.72rem',
              color: '#A78BFA',
              letterSpacing: '0.04em',
            }}
          >
            AssetTrack Dashboard
          </span>
        </div>
        <span
          style={{
            fontSize: '0.6rem',
            padding: '2px 8px',
            borderRadius: 4,
            background: 'rgba(139,92,246,0.15)',
            color: '#C4B5FD',
            fontFamily: 'monospace',
            border: '1px solid rgba(139,92,246,0.3)',
          }}
        >
          ðŸ”’ Secured
        </span>
      </div>

      {/* Metric cards */}
      <div style={{ display: 'flex', gap: 8 }}>
        {[
          { label: 'Total Assets', val: '1,284', color: '#8B5CF6' },
          { label: 'Active', val: '1,102', color: '#22C55E' },
          { label: 'Depts', val: '14', color: '#22D3EE' },
        ].map((m) => (
          <div
            key={m.label}
            style={{
              flex: 1,
              background: '#14141B',
              borderRadius: 8,
              padding: '8px 10px',
              border: `1px solid ${m.color}28`,
            }}
          >
            <div style={{ fontSize: '0.57rem', color: '#6B7280', fontFamily: 'monospace', marginBottom: 3 }}>
              {m.label}
            </div>
            <div
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: m.color,
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {m.val}
            </div>
          </div>
        ))}
      </div>

      {/* Asset rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {[
          { name: 'Dell Monitor 24"', role: 'Admin', status: 'Active', color: '#22C55E' },
          { name: 'HP ProBook 450', role: 'Manager', status: 'Active', color: '#22C55E' },
          { name: 'Cisco Router', role: 'User', status: 'Maintenance', color: '#F59E0B' },
        ].map((a) => (
          <div
            key={a.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#14141B',
              borderRadius: 7,
              padding: '6px 10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <QrCode size={11} color="#6B7280" />
              <span style={{ fontSize: '0.65rem', color: '#D1D5DB', fontFamily: 'monospace' }}>
                {a.name}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span
                style={{
                  fontSize: '0.56rem',
                  padding: '1px 6px',
                  borderRadius: 4,
                  background: 'rgba(139,92,246,0.12)',
                  color: '#A78BFA',
                  fontFamily: 'monospace',
                }}
              >
                {a.role}
              </span>
              <span
                style={{
                  fontSize: '0.56rem',
                  padding: '1px 6px',
                  borderRadius: 4,
                  background: `${a.color}18`,
                  color: a.color,
                  fontFamily: 'monospace',
                }}
              >
                {a.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Auth badges */}
      <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
        {['JWT Auth', 'MFA/TOTP', 'RBAC', 'SendGrid'].map((b) => (
          <span
            key={b}
            style={{
              fontSize: '0.54rem',
              padding: '2px 7px',
              borderRadius: 4,
              background: 'rgba(139,92,246,0.1)',
              color: '#A78BFA',
              fontFamily: 'monospace',
              border: '1px solid rgba(139,92,246,0.2)',
              whiteSpace: 'nowrap',
            }}
          >
            {b}
          </span>
        ))}
      </div>

      {/* Watermark */}
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          right: 12,
          opacity: 0.06,
          pointerEvents: 'none',
        }}
      >
        <QrCode size={52} color="#8B5CF6" />
      </div>
    </div>
  );
}

function ResearchAIVisual() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#0A0A0F',
        borderRadius: 12,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        overflow: 'hidden',
      }}
    >
      {/* PDF upload panel */}
      <div
        style={{
          background: '#14141B',
          borderRadius: 8,
          padding: '9px 12px',
          border: '1px solid rgba(34,211,238,0.18)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <FileText size={15} color="#22D3EE" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '0.65rem', color: '#D1D5DB', fontFamily: 'monospace' }}>
            research_paper.pdf
          </div>
          <div style={{ fontSize: '0.57rem', color: '#6B7280', fontFamily: 'monospace' }}>
            Uploaded Â· 2.4 MB
          </div>
        </div>
        <span
          style={{
            fontSize: '0.57rem',
            padding: '2px 7px',
            borderRadius: 4,
            background: 'rgba(34,211,238,0.1)',
            color: '#22D3EE',
            fontFamily: 'monospace',
          }}
        >
          Analyzed âœ“
        </span>
      </div>

      {/* AI Summary panel */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(99,102,241,0.06))',
          borderRadius: 8,
          padding: '10px 12px',
          border: '1px solid rgba(139,92,246,0.22)',
          flex: 1,
        }}
      >
        <div
          style={{
            fontSize: '0.62rem',
            color: '#8B5CF6',
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          âœ¦ AI Summary
        </div>
        {[88, 96, 72, 84].map((w, i) => (
          <div
            key={i}
            style={{
              height: 6,
              width: `${w}%`,
              background: 'rgba(255,255,255,0.08)',
              borderRadius: 3,
              marginBottom: 6,
            }}
          />
        ))}
        <div style={{ display: 'flex', gap: 5, marginTop: 10, flexWrap: 'wrap' }}>
          {['Key Findings', 'Methodology', 'Conclusions'].map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '0.56rem',
                padding: '2px 7px',
                borderRadius: 4,
                background: 'rgba(139,92,246,0.14)',
                color: '#A78BFA',
                fontFamily: 'monospace',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Chat bubble */}
      <div
        style={{
          background: '#14141B',
          borderRadius: 8,
          padding: '7px 12px',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{ fontSize: '0.57rem', color: '#6B7280', fontFamily: 'monospace', marginBottom: 3 }}>
          You
        </div>
        <div style={{ fontSize: '0.63rem', color: '#D1D5DB', fontFamily: 'monospace' }}>
          What is the main hypothesis?
        </div>
      </div>
    </div>
  );
}

function ECommerceVisual() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#0A0A0F',
        borderRadius: 12,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Store header */}
      <div
        style={{
          background: '#14141B',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          padding: '8px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: '0.72rem',
            color: '#6366F1',
          }}
        >
          MERN Store
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              fontSize: '0.57rem',
              padding: '2px 7px',
              borderRadius: 4,
              background: 'rgba(99,102,241,0.12)',
              color: '#A5B4FC',
              fontFamily: 'monospace',
            }}
          >
            TypeScript
          </span>
          <div style={{ position: 'relative' }}>
            <ShoppingBag size={14} color="#6366F1" />
            <span
              style={{
                position: 'absolute',
                top: -4,
                right: -4,
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: '#6366F1',
                fontSize: '0.45rem',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}
            >
              3
            </span>
          </div>
        </div>
      </div>

      {/* Product grid */}
      <div style={{ padding: 12, flex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 7 }}>
          {[
            { name: 'Product A', price: '$29', color: '#8B5CF6' },
            { name: 'Product B', price: '$49', color: '#6366F1' },
            { name: 'Product C', price: '$19', color: '#22D3EE' },
            { name: 'Product D', price: '$89', color: '#8B5CF6' },
            { name: 'Product E', price: '$35', color: '#6366F1' },
            { name: 'Product F', price: '$55', color: '#22D3EE' },
          ].map((p) => (
            <div
              key={p.name}
              style={{
                background: '#14141B',
                borderRadius: 7,
                padding: '7px 6px',
                border: '1px solid rgba(255,255,255,0.05)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: 24,
                  borderRadius: 4,
                  background: `${p.color}18`,
                  marginBottom: 5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 3,
                    background: `${p.color}40`,
                  }}
                />
              </div>
              <div style={{ fontSize: '0.5rem', color: '#9CA3AF', fontFamily: 'monospace' }}>
                {p.name}
              </div>
              <div
                style={{
                  fontSize: '0.6rem',
                  color: p.color,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  marginTop: 2,
                }}
              >
                {p.price}
              </div>
            </div>
          ))}
        </div>

        {/* API stat */}
        <div
          style={{
            marginTop: 10,
            padding: '5px 10px',
            background: 'rgba(99,102,241,0.07)',
            borderRadius: 6,
            border: '1px solid rgba(99,102,241,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: '0.57rem', color: '#6B7280', fontFamily: 'monospace' }}>
            Avg API response
          </span>
          <span
            style={{
              fontSize: '0.6rem',
              color: '#22C55E',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
            }}
          >
            &lt;300ms
          </span>
        </div>
      </div>
    </div>
  );
}

function AyodhyaBlossomVisual() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(145deg, #0D0A04, #100C06)',
        borderRadius: 12,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Heart size={14} color="#F59E0B" />
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: '0.72rem',
            color: '#F59E0B',
          }}
        >
          Ayodhya Blossom
        </span>
        <span
          style={{
            marginLeft: 'auto',
            fontSize: '0.57rem',
            padding: '2px 7px',
            borderRadius: 4,
            background: 'rgba(245,158,11,0.12)',
            color: '#FCD34D',
            fontFamily: 'monospace',
            border: '1px solid rgba(245,158,11,0.22)',
          }}
        >
          Donation Platform
        </span>
      </div>

      {/* Donation form */}
      <div
        style={{
          background: '#14141B',
          borderRadius: 9,
          padding: '10px 12px',
          border: '1px solid rgba(245,158,11,0.15)',
          display: 'flex',
          flexDirection: 'column',
          gap: 7,
        }}
      >
        {/* Amount selector */}
        <div style={{ display: 'flex', gap: 5 }}>
          {['â‚¹100', 'â‚¹500', 'â‚¹1000'].map((amt, i) => (
            <div
              key={amt}
              style={{
                flex: 1,
                padding: '5px 4px',
                borderRadius: 5,
                textAlign: 'center',
                background: i === 1 ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${i === 1 ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.07)'}`,
                fontSize: '0.6rem',
                color: i === 1 ? '#FCD34D' : '#6B7280',
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
              }}
            >
              {amt}
            </div>
          ))}
        </div>

        {/* Input field mock */}
        <div
          style={{
            height: 24,
            borderRadius: 5,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 8px',
          }}
        >
          <span style={{ fontSize: '0.57rem', color: '#4B5563', fontFamily: 'monospace' }}>
            your@email.com
          </span>
        </div>

        {/* Submit button */}
        <div
          style={{
            height: 24,
            borderRadius: 5,
            background: 'linear-gradient(90deg, #F59E0B, #D97706)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: '0.6rem',
              color: '#000',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
            }}
          >
            Donate Now â†’
          </span>
        </div>
      </div>

      {/* Test coverage badge */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '5px 10px',
          background: 'rgba(34,197,94,0.07)',
          borderRadius: 6,
          border: '1px solid rgba(34,197,94,0.15)',
        }}
      >
        <span style={{ fontSize: '0.57rem', color: '#6B7280', fontFamily: 'monospace' }}>
          Jest test coverage
        </span>
        <span
          style={{
            fontSize: '0.62rem',
            color: '#22C55E',
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            marginLeft: 'auto',
          }}
        >
          80%+ âœ“
        </span>
      </div>

      {/* Tech badges */}
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 'auto' }}>
        {['React', 'Tailwind', 'Jest', 'Gmail API'].map((t) => (
          <span
            key={t}
            style={{
              fontSize: '0.54rem',
              padding: '2px 6px',
              borderRadius: 4,
              background: 'rgba(245,158,11,0.09)',
              color: '#FCD34D',
              fontFamily: 'monospace',
              border: '1px solid rgba(245,158,11,0.18)',
              whiteSpace: 'nowrap',
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Watermark */}
      <div
        style={{
          position: 'absolute',
          bottom: 8,
          right: 10,
          opacity: 0.06,
          fontSize: '3rem',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        ðŸŒ¸
      </div>
    </div>
  );
}

function RestaurantVisual() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(145deg, #030D09, #071510)',
        borderRadius: 12,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <span style={{ fontSize: '1rem' }}>ðŸ½ï¸</span>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '0.72rem',
              color: '#10B981',
              letterSpacing: '0.04em',
            }}
          >
            Restaurant Manager
          </span>
        </div>
        <span
          style={{
            fontSize: '0.6rem',
            padding: '2px 7px',
            borderRadius: 4,
            background: 'rgba(16,185,129,0.12)',
            color: '#6EE7B7',
            fontFamily: 'monospace',
            border: '1px solid rgba(16,185,129,0.25)',
          }}
        >
          Django 4.2
        </span>
      </div>

      {/* API endpoint list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {[
          { method: 'GET',    endpoint: '/api/products/', status: '200' },
          { method: 'POST',   endpoint: '/api/orders/',   status: '201' },
          { method: 'GET',    endpoint: '/api/account/',  status: '200' },
        ].map((r) => (
          <div
            key={r.endpoint}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(16,185,129,0.05)',
              borderRadius: 7,
              padding: '6px 10px',
              border: '1px solid rgba(16,185,129,0.1)',
            }}
          >
            <span
              style={{
                fontSize: '0.58rem',
                padding: '2px 6px',
                borderRadius: 4,
                background: r.method === 'GET' ? 'rgba(99,102,241,0.2)' : 'rgba(16,185,129,0.2)',
                color: r.method === 'GET' ? '#A5B4FC' : '#6EE7B7',
                fontFamily: 'monospace',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {r.method}
            </span>
            <span
              style={{
                fontSize: '0.65rem',
                color: '#D1D5DB',
                fontFamily: 'monospace',
                flex: 1,
              }}
            >
              {r.endpoint}
            </span>
            <span style={{ fontSize: '0.6rem', color: '#6EE7B7', fontFamily: 'monospace' }}>
              {r.status}
            </span>
          </div>
        ))}
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
        {[
          { label: 'Products', val: '24' },
          { label: 'Orders',   val: '138' },
          { label: 'Users',    val: '12' },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              flex: 1,
              background: 'rgba(16,185,129,0.06)',
              borderRadius: 7,
              padding: '7px 8px',
              border: '1px solid rgba(16,185,129,0.12)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '0.95rem',
                fontWeight: 700,
                color: '#10B981',
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {s.val}
            </div>
            <div style={{ fontSize: '0.56rem', color: '#6B7280', fontFamily: 'monospace', marginTop: 1 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Watermark */}
      <div
        style={{
          position: 'absolute',
          bottom: 8,
          right: 10,
          opacity: 0.06,
          fontSize: '3rem',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        ðŸ´
      </div>
    </div>
  );
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// VISUAL MAP
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const visuals = {
  '01': AssetTrackVisual,
  '02': ResearchAIVisual,
  '03': ECommerceVisual,
  '04': AyodhyaBlossomVisual,
  '05': RestaurantVisual,
};

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// PROJECT CARD
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function ProjectCard({ project, index, onViewDetails }) {
  const ref        = useRef(null);
  const inView     = useInView(ref, { once: true, margin: '-60px' });
  const Visual     = visuals[project.id];
  const isFeatured = project.featured;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sp = { stiffness: 80, damping: 22 };
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), sp);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), sp);

  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

  const onMove = useCallback(
    (e) => {
      if (isTouch) return;
      const r = e.currentTarget.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width - 0.5);
      my.set((e.clientY - r.top) / r.height - 0.5);
    },
    [mx, my, isTouch]
  );

  const onLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  // Disable link when placeholder
  const hasRealGithub = project.githubUrl && project.githubUrl !== '#';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`perspective-wrapper ${isFeatured ? 'featured-card' : ''}`}
      style={{ gridColumn: isFeatured ? 'span 2' : 'span 1' }}
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          rotateX: isTouch ? 0 : rotX,
          rotateY: isTouch ? 0 : rotY,
          transformStyle: 'preserve-3d',
          background: '#14141B',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 20,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: isFeatured ? undefined : 'column',
          willChange: 'transform',
          height: '100%',
        }}
        whileHover={{
          borderColor: `${project.color}45`,
          boxShadow: `0 24px 60px rgba(0,0,0,0.45), 0 0 0 1px ${project.color}22`,
          y: -5,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 24 }}
      >
        {/* Visual pane */}
        <div
          style={{
            flex: isFeatured ? '0 0 50%' : undefined,
            height: isFeatured ? undefined : 200,
            minHeight: isFeatured ? 280 : undefined,
            background: '#0A0A0F',
            position: 'relative',
            overflow: 'hidden',
            borderRight: isFeatured ? '1px solid rgba(255,255,255,0.05)' : 'none',
            borderBottom: !isFeatured ? '1px solid rgba(255,255,255,0.05)' : 'none',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(ellipse at 65% 35%, ${project.color}14 0%, transparent 70%)`,
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
          <div style={{ position: 'absolute', inset: 12, zIndex: 1 }}>
            {Visual && <Visual />}
          </div>
        </div>

        {/* Content pane */}
        <div
          style={{
            flex: 1,
            padding: isFeatured ? '32px' : '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: isFeatured ? 14 : 11,
          }}
        >
          {/* Number + category badge */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 800,
                fontSize: '0.72rem',
                color: project.color,
                letterSpacing: '0.12em',
                opacity: 0.7,
              }}
            >
              {project.id}
            </span>
            <span
              style={{
                fontSize: '0.63rem',
                padding: '3px 10px',
                borderRadius: 20,
                background: `${project.color}14`,
                color: project.color,
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                letterSpacing: '0.04em',
                border: `1px solid ${project.color}28`,
              }}
            >
              {project.category}
            </span>
          </div>

          {/* Title + subtitle */}
          <div>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: isFeatured ? '1.6rem' : '1.15rem',
                color: '#F5F5F7',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                marginBottom: 4,
              }}
            >
              {project.title}
            </h3>
            <p
              style={{
                fontSize: '0.75rem',
                color: project.color,
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 500,
                opacity: 0.75,
              }}
            >
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <p
            style={{
              fontSize: '0.875rem',
              color: '#71717A',
              fontFamily: "'Inter', sans-serif",
              lineHeight: 1.78,
              flex: 1,
            }}
          >
            {project.description}
          </p>

          {/* Tech tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '0.66rem',
                  padding: '3px 9px',
                  borderRadius: 6,
                  background: 'rgba(255,255,255,0.03)',
                  color: '#52525B',
                  fontFamily: 'monospace',
                  border: '1px solid rgba(255,255,255,0.06)',
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#A1A1AA';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#52525B';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Deploy tags (if any) */}
          {project.deployTags && project.deployTags.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span
                style={{
                  fontSize: '0.58rem',
                  color: '#374151',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Deploy:
              </span>
              {project.deployTags.map((d) => (
                <span
                  key={d}
                  style={{
                    fontSize: '0.58rem',
                    padding: '2px 7px',
                    borderRadius: 4,
                    background: `${project.color}0D`,
                    color: project.color,
                    fontFamily: 'monospace',
                    border: `1px solid ${project.color}20`,
                    opacity: 0.8,
                  }}
                >
                  {d}
                </span>
              ))}
            </div>
          )}

          {/* Links */}
          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            {hasRealGithub ? (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                whileHover={{ y: -1 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  fontSize: '0.78rem',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  color: '#71717A',
                  textDecoration: 'none',
                  padding: '7px 14px',
                  borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.08)',
                  transition: 'color 0.2s ease, border-color 0.2s ease, background 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#F5F5F7';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#71717A';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <Github size={14} />
                Code
                <motion.span
                  animate={{ x: [0, 2, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                >
                  <ArrowUpRight size={11} />
                </motion.span>
              </motion.a>
            ) : (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  fontSize: '0.78rem',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  color: '#374151',
                  padding: '7px 14px',
                  borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.04)',
                  cursor: 'default',
                  userSelect: 'none',
                }}
                title="Repository link coming soon"
              >
                <Github size={14} />
                Private Repo
              </span>
            )}

            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                whileHover={{ y: -1 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  fontSize: '0.78rem',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  color: '#F5F5F7',
                  textDecoration: 'none',
                  padding: '7px 14px',
                  borderRadius: 8,
                  background: `${project.color}1A`,
                  border: `1px solid ${project.color}40`,
                  transition: 'background 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${project.color}2D`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = `${project.color}1A`;
                }}
              >
                <ExternalLink size={14} />
                Live Demo
              </motion.a>
            )}
          </div>

          {/* View Details button */}
          <motion.button
            onClick={() => onViewDetails(project)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            aria-label={`View ${project.title} case study`}
            style={{
              marginTop: 10,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontSize: '0.76rem',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              color: project.color,
              background: `${project.color}10`,
              border: `1px solid ${project.color}30`,
              padding: '6px 14px',
              borderRadius: 8,
              cursor: 'pointer',
              transition: 'background 0.2s, border-color 0.2s',
              alignSelf: 'flex-start',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${project.color}1E`;
              e.currentTarget.style.borderColor = `${project.color}55`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `${project.color}10`;
              e.currentTarget.style.borderColor = `${project.color}30`;
            }}
          >
            <BookOpen size={12} />
            View Details
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// MAIN SECTION
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function Projects() {
  const sectionRef = useRef(null);
  const inView     = useInView(sectionRef, { once: true, margin: '-80px' });
  const [activeProject, setActiveProject] = useState(null);

  return (
    <>
      <section
        id="projects"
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
          width: 600,
          height: 600,
          bottom: '-10%',
          right: '-5%',
          background: 'radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 65%)',
        }}
      />
      <div
        className="ambient-blob"
        style={{
          width: 400,
          height: 400,
          top: '10%',
          left: '-8%',
          background: 'radial-gradient(ellipse, rgba(34,211,238,0.05) 0%, transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div style={{ marginBottom: '4rem' }}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1rem' }}
          >
            03 / Featured Projects
          </motion.p>

          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Projects that solve
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              real problems.
            </span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div
          className="projects-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1.25rem',
          }}
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onViewDetails={setActiveProject} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
          .featured-card {
            grid-column: span 1 !important;
          }
          .featured-card > div {
            flex-direction: column !important;
          }
          .featured-card > div > div:first-child {
            flex: none !important;
            height: 220px !important;
            border-right: none !important;
            border-bottom: 1px solid rgba(255,255,255,0.05) !important;
          }
        }
      `}</style>
    </section>

    {/* Case study modal — rendered outside section so it covers the full viewport */}
    <AnimatePresence>
      {activeProject && (
        <ProjectModal
          key={activeProject.id}
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </AnimatePresence>
    </>
  );
}
