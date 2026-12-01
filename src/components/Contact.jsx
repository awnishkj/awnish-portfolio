import { useRef, useCallback } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { personalInfo } from "../data/config";

function MagneticBtn({ children, style, href, onClick, ariaLabel, disabled }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sp = { stiffness: 180, damping: 18 };
  const x = useSpring(mx, sp);
  const y = useSpring(my, sp);
  const isTouch = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;
  const onMove = useCallback((e) => {
    if (isTouch || disabled) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.22);
  }, [mx, my, isTouch, disabled]);
  const onLeave = useCallback(() => { mx.set(0); my.set(0); }, [mx, my]);
  if (href) {
    return (
      <motion.a ref={ref} href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} style={{ ...style, x, y }} onMouseMove={onMove} onMouseLeave={onLeave}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button ref={ref} onClick={onClick} aria-label={ariaLabel} style={{ ...style, x, y }} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </motion.button>
  );
}

function ContactCard({ icon, label, value, href, color, delay, inView }) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("mailto") ? "_self" : "_blank"}
      rel="noopener noreferrer"
      aria-label={label}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ display:"flex", alignItems:"center", gap:16, padding:"18px 22px", background:"#14141B", border:"1px solid rgba(255,255,255,0.07)", borderRadius:16, textDecoration:"none", transition:"border-color 0.25s ease,background 0.25s ease,transform 0.25s ease,box-shadow 0.25s ease", willChange:"transform", flex:"1 1 auto", minWidth:220 }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor=`${color}50`; e.currentTarget.style.background=`${color}08`; e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 12px 36px rgba(0,0,0,0.3)`; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor="rgba(255,255,255,0.07)"; e.currentTarget.style.background="#14141B"; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}
    >
      <div style={{ width:44, height:44, borderRadius:12, background:`${color}14`, border:`1px solid ${color}28`, display:"flex", alignItems:"center", justifyContent:"center", color, flexShrink:0 }}>
        {icon}
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, fontSize:"0.78rem", color:"#52525B", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:3 }}>{label}</p>
        <p style={{ fontFamily:"monospace", fontSize:"0.875rem", color:"#D1D5DB", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{value}</p>
      </div>
      <ArrowUpRight size={16} color="#374151" style={{ flexShrink:0 }} />
    </motion.a>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const contactCards = [
    { icon: <Mail size={20} />, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: "#22D3EE" },
    { icon: <Linkedin size={20} />, label: "LinkedIn", value: "awnish-kumar-jaiswal", href: personalInfo.linkedin, color: "#6366F1" },
    { icon: <Github size={20} />, label: "GitHub", value: "github.com/awnishkj", href: personalInfo.github, color: "#8B5CF6" },
  ];
  return (
    <section id="contact" ref={sectionRef} style={{ padding:"clamp(80px,10vw,140px) 0", background:"transparent", position:"relative", overflow:"hidden" }}>
      <motion.div className="ambient-blob" animate={{ scale:[1,1.1,1], opacity:[0.4,0.65,0.4] }} transition={{ duration:6, repeat:Infinity, ease:"easeInOut" }} style={{ width:700, height:700, top:"50%", left:"50%", transform:"translate(-50%,-50%)", background:"radial-gradient(ellipse,rgba(139,92,246,0.09) 0%,rgba(99,102,241,0.04) 45%,transparent 70%)" }} />
      <div className="ambient-blob" style={{ width:300, height:300, top:"5%", left:"-4%", background:"radial-gradient(ellipse,rgba(34,211,238,0.06) 0%,transparent 65%)" }} />
      <div className="ambient-blob" style={{ width:250, height:250, bottom:"8%", right:"-3%", background:"radial-gradient(ellipse,rgba(99,102,241,0.07) 0%,transparent 65%)" }} />
      <div className="max-w-7xl mx-auto px-6" style={{ position:"relative", zIndex:1 }}>
        <motion.div initial={{ opacity:0, y:16 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.5 }} style={{ textAlign:"center", marginBottom:"1.5rem" }}>
          <span style={{ display:"inline-flex", alignItems:"center", gap:8, fontSize:"0.72rem", fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, letterSpacing:"0.3em", textTransform:"uppercase", color:"#8B5CF6" }}>
            <span style={{ width:24, height:1, background:"linear-gradient(90deg,transparent,#8B5CF6)", display:"inline-block" }} />
            {"Let's Connect"}
            <span style={{ width:24, height:1, background:"linear-gradient(90deg,#8B5CF6,transparent)", display:"inline-block" }} />
          </span>
        </motion.div>
        <motion.div initial={{ opacity:0, y:28 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.7, delay:0.1, ease:[0.22,1,0.36,1] }} style={{ textAlign:"center", marginBottom:"1.25rem" }}>
          <h2 className="section-heading" style={{ marginBottom:"1.1rem", lineHeight:1.1 }}>
            {"Let's build something"}
            <br />
            <span style={{ background:"linear-gradient(135deg,#8B5CF6 0%,#6366F1 50%,#22D3EE 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
              great together.
            </span>
          </h2>
          <p style={{ fontSize:"1rem", color:"#71717A", fontFamily:"'Inter',sans-serif", maxWidth:520, margin:"0 auto", lineHeight:1.8 }}>
            {"I'm currently open to software development internships, entry-level opportunities, and exciting projects. If you have an opportunity or want to discuss technology, feel free to reach out."}
          </p>
        </motion.div>
        <motion.div initial={{ opacity:0, scale:0.9 }} animate={inView?{opacity:1,scale:1}:{}} transition={{ duration:0.5, delay:0.25 }} style={{ display:"flex", justifyContent:"center", marginBottom:"3.5rem" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"7px 18px", borderRadius:20, background:"rgba(34,197,94,0.07)", border:"1px solid rgba(34,197,94,0.22)" }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:"#22C55E", boxShadow:"0 0 8px #22C55E", display:"inline-block", animation:"glowPulse 2s ease-in-out infinite" }} />
            <span style={{ fontSize:"0.78rem", fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, color:"#86EFAC", letterSpacing:"0.03em" }}>Open to opportunities</span>
          </div>
        </motion.div>
        <motion.div initial={{ opacity:0, y:32 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.7, delay:0.3, ease:[0.22,1,0.36,1] }} style={{ maxWidth:820, margin:"0 auto", background:"#14141B", border:"1px solid rgba(255,255,255,0.08)", borderRadius:24, padding:"clamp(28px,5vw,48px)", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, left:"50%", transform:"translateX(-50%)", width:"60%", height:1, pointerEvents:"none", background:"linear-gradient(90deg,transparent,rgba(139,92,246,0.5),rgba(34,211,238,0.3),transparent)" }} />
          <div style={{ marginBottom:"2rem" }}>
            <p style={{ fontSize:"0.72rem", color:"#374151", fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:"1rem" }}>Contact Details</p>
            <div className="contact-cards-row" style={{ display:"flex", flexWrap:"wrap", gap:"0.75rem" }}>
              {contactCards.map((card, i) => (
                <ContactCard key={card.label} {...card} delay={0.4 + i * 0.08} inView={inView} />
              ))}
            </div>
          </div>
          <div style={{ height:1, background:"rgba(255,255,255,0.055)", margin:"0 0 1.75rem" }} />
          <div className="cta-row" style={{ display:"flex", gap:"0.875rem", flexWrap:"wrap" }}>
            <MagneticBtn href={`mailto:${personalInfo.email}`} ariaLabel="Send me an email" style={{ flex:"1 1 auto", display:"flex", alignItems:"center", justifyContent:"center", gap:9, padding:"14px 24px", borderRadius:12, fontSize:"0.9rem", fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, color:"#fff", textDecoration:"none", background:"linear-gradient(135deg,#8B5CF6,#6366F1)", boxShadow:"0 0 24px rgba(139,92,246,0.3)", border:"none", cursor:"pointer", whiteSpace:"nowrap" }}>
              <Mail size={16} />Send me an email
            </MagneticBtn>
            <MagneticBtn href={personalInfo.github} ariaLabel="View GitHub profile" style={{ flex:"1 1 auto", display:"flex", alignItems:"center", justifyContent:"center", gap:9, padding:"14px 24px", borderRadius:12, fontSize:"0.9rem", fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, color:"#F5F5F7", textDecoration:"none", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.12)", cursor:"pointer", whiteSpace:"nowrap" }}>
              <Github size={16} />View GitHub<ArrowUpRight size={14} />
            </MagneticBtn>
            <MagneticBtn href={personalInfo.linkedin} ariaLabel="View LinkedIn profile" style={{ flex:"0 0 auto", display:"flex", alignItems:"center", justifyContent:"center", gap:9, padding:"14px 20px", borderRadius:12, fontSize:"0.9rem", fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, color:"#A5B4FC", textDecoration:"none", background:"rgba(99,102,241,0.08)", border:"1px solid rgba(99,102,241,0.25)", cursor:"pointer", whiteSpace:"nowrap" }}>
              <Linkedin size={16} />LinkedIn
            </MagneticBtn>
          </div>
        </motion.div>
      </div>
      <style>{`@media(max-width:640px){.contact-cards-row{flex-direction:column!important;}.cta-row{flex-direction:column!important;}}`}</style>
    </section>
  );
}