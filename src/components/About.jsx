import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Lightbulb, BookOpen, Hammer } from 'lucide-react';

const highlights = [
  { icon: <Lightbulb size={18} />, title: 'Problem Solver',     desc: 'Breaking challenges into practical solutions.',  color: '#8B5CF6' },
  { icon: <BookOpen  size={18} />, title: 'Continuous Learner', desc: 'Always exploring new tools and technologies.',   color: '#6366F1' },
  { icon: <Hammer    size={18} />, title: 'Builder',            desc: 'Turning ideas into working projects.',           color: '#22D3EE' },
];

function HighlightCard({ icon, title, desc, color, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ background:'#14141B',border:'1px solid rgba(255,255,255,0.07)',borderRadius:14,padding:'20px',display:'flex',flexDirection:'column',gap:10,transition:'border-color 0.3s ease,transform 0.3s ease,box-shadow 0.3s ease',cursor:'default',willChange:'transform' }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor=`${color}45`; e.currentTarget.style.transform='translateY(-3px) translateX(2px)'; e.currentTarget.style.boxShadow=`0 8px 30px ${color}18`; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.transform='translateY(0) translateX(0)'; e.currentTarget.style.boxShadow='none'; }}
    >
      <div style={{ width:38,height:38,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',background:`${color}18`,color,border:`1px solid ${color}28` }}>
        {icon}
      </div>
      <div>
        <p style={{ fontFamily:"'Space Grotesk',sans-serif",fontWeight:600,fontSize:'0.95rem',color:'#F5F5F7',marginBottom:4 }}>{title}</p>
        <p style={{ fontSize:'0.83rem',color:'#71717A',fontFamily:"'Inter',sans-serif",lineHeight:1.65 }}>{desc}</p>
      </div>
    </motion.div>
  );
}

function RotatingBadge() {
  const r = 54;
  const text = 'LEARN â€¢ BUILD â€¢ EXPLORE â€¢ REPEAT â€¢ ';
  return (
    <div style={{ width:130,height:130,position:'relative',flexShrink:0 }}>
      <div style={{ position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',zIndex:1 }}>
        <motion.div whileHover={{ scale:1.12 }} transition={{ type:'spring',stiffness:300 }}
          style={{ width:42,height:42,borderRadius:'50%',background:'linear-gradient(135deg,#8B5CF6,#6366F1)',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 0 24px rgba(139,92,246,0.45)',cursor:'default' }}>
          <span style={{ fontSize:'1rem' }}>âœ¦</span>
        </motion.div>
      </div>
      <div className="rotate-text" style={{ position:'absolute',inset:0 }}>
        <svg viewBox="0 0 130 130" style={{ width:'100%',height:'100%' }}>
          <defs>
            <path id="cp-about" d={`M 65 65 m -${r} 0 a ${r} ${r} 0 1 1 ${r*2} 0 a ${r} ${r} 0 1 1 -${r*2} 0`} />
          </defs>
          <text style={{ fontSize:8.5,fill:'#52525B',fontFamily:"'Space Grotesk',sans-serif",fontWeight:600,letterSpacing:'0.08em' }}>
            <textPath href="#cp-about">{text}</textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } };
  const item = { hidden: { opacity:0,y:22 }, show: { opacity:1,y:0,transition:{ duration:0.65,ease:[0.22,1,0.36,1] } } };

  return (
    <section id="about" ref={sectionRef} style={{ padding:'clamp(80px,10vw,140px) 0',background:'transparent',position:'relative',overflow:'hidden' }}>
      <motion.div
        initial={{ scaleY:0 }}
        animate={inView ? { scaleY:1 } : {}}
        transition={{ duration:1.2,delay:0.3,ease:[0.22,1,0.36,1] }}
        style={{ position:'absolute',left:0,top:'15%',bottom:'15%',width:2,background:'linear-gradient(to bottom,transparent,rgba(139,92,246,0.3),transparent)',transformOrigin:'top',pointerEvents:'none' }}
      />
      <div className="ambient-blob" style={{ width:400,height:400,top:'20%',right:'-10%',background:'radial-gradient(ellipse,rgba(99,102,241,0.07) 0%,transparent 65%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <motion.p className="section-label" initial={{ opacity:0,y:16 }} animate={inView ? {opacity:1,y:0}:{}} transition={{ duration:0.5 }} style={{ marginBottom:'1.5rem' }}>
          01 / About Me
        </motion.p>

        <div style={{ display:'grid',gridTemplateColumns:'minmax(0,1fr)',gap:'4rem',alignItems:'start' }} className="lg:grid-two-col">
          <motion.div variants={container} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            <motion.h2 variants={item} className="section-heading" style={{ marginBottom:'2rem' }}>
              Curious mind.
              <br />
              <span style={{ background:'linear-gradient(135deg,#8B5CF6,#6366F1)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text' }}>
                Creative builder.
              </span>
            </motion.h2>

            <motion.p variants={item} style={{ color:'#A1A1AA',fontSize:'0.97rem',fontFamily:"'Inter',sans-serif",lineHeight:1.88,marginBottom:'1rem' }}>
              I'm a developer who enjoys turning ideas into practical digital experiences.
              My journey involves learning by building, experimenting with technologies, and
              continuously improving my ability to create useful applications.
            </motion.p>

            <motion.p variants={item} style={{ color:'#A1A1AA',fontSize:'0.97rem',fontFamily:"'Inter',sans-serif",lineHeight:1.88,marginBottom:'2.5rem' }}>
              From frontend interfaces to backend logic and AI-powered ideas, I enjoy exploring
              how technology can make everyday workflows smarter and simpler.
            </motion.p>

            <motion.div variants={item} style={{ display:'flex',alignItems:'center',gap:'1.5rem' }}>
              <RotatingBadge />
              <div>
                <p style={{ fontFamily:"'Space Grotesk',sans-serif",fontWeight:600,fontSize:'0.9rem',color:'#F5F5F7',marginBottom:4 }}>My developer philosophy</p>
                <p style={{ fontSize:'0.82rem',color:'#71717A',fontFamily:"'Inter',sans-serif",lineHeight:1.6 }}>Consistent learning and consistent building.</p>
              </div>
            </motion.div>
          </motion.div>

          <div style={{ display:'flex',flexDirection:'column',gap:'1rem' }}>
            {highlights.map((h, i) => <HighlightCard key={h.title} {...h} delay={0.2 + i * 0.1} />)}
          </div>
        </div>
      </div>

      <style>{`@media (min-width:1024px){.lg\\:grid-two-col{grid-template-columns:1fr 1fr !important;}}`}</style>
    </section>
  );
}
