import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const pos     = useRef({ x: -200, y: -200 });
  const ring    = useRef({ x: -200, y: -200 });
  const raf     = useRef(null);
  const hovered = useRef(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    const lerp = (a, b, t) => a + (b - a) * t;

    const loop = () => {
      raf.current = requestAnimationFrame(loop);
      const dot  = dotRef.current;
      const r    = ringRef.current;
      if (!dot || !r) return;

      dot.style.transform = `translate(${pos.current.x - 4}px,${pos.current.y - 4}px)`;

      ring.current.x = lerp(ring.current.x, pos.current.x, 0.14);
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.14);
      const sz = hovered.current ? 42 : 30;
      r.style.width     = `${sz}px`;
      r.style.height    = `${sz}px`;
      r.style.transform = `translate(${ring.current.x - sz/2}px,${ring.current.y - sz/2}px)`;
    };
    raf.current = requestAnimationFrame(loop);

    const onMove  = (e) => { pos.current = { x:e.clientX, y:e.clientY }; setVisible(true); };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const addH    = () => { hovered.current = true; };
    const remH    = () => { hovered.current = false; };

    document.addEventListener('mousemove',  onMove,  { passive:true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    const attach = () => {
      document.querySelectorAll('a,button,[role="button"],input,select,textarea,label').forEach((el) => {
        el.addEventListener('mouseenter', addH);
        el.addEventListener('mouseleave', remH);
      });
    };
    attach();
    const t = setTimeout(attach, 1200);

    return () => {
      cancelAnimationFrame(raf.current);
      clearTimeout(t);
      document.removeEventListener('mousemove',  onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      document.querySelectorAll('a,button,[role="button"],input,select,textarea,label').forEach((el) => {
        el.removeEventListener('mouseenter', addH);
        el.removeEventListener('mouseleave', remH);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        style={{
          position:'fixed', top:0, left:0,
          width:30, height:30, borderRadius:'50%',
          border:'1.5px solid rgba(139,92,246,0.65)',
          pointerEvents:'none', zIndex:9999,
          opacity: visible ? 1 : 0,
          transition:'opacity 0.2s ease,width 0.18s ease,height 0.18s ease',
          willChange:'transform',
        }}
      />
      <div
        ref={dotRef}
        style={{
          position:'fixed', top:0, left:0,
          width:8, height:8, borderRadius:'50%',
          backgroundColor:'#8B5CF6',
          pointerEvents:'none', zIndex:10000,
          opacity: visible ? 0.9 : 0,
          boxShadow:'0 0 8px rgba(139,92,246,0.7)',
          transition:'opacity 0.2s ease',
          willChange:'transform',
        }}
      />
    </>
  );
}
