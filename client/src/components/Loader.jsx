import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

/** Real loader: waits for fonts, then counts to 100 (min ~1.7s so it reads as a moment, not a flash). */
export default function Loader({ onDone }) {
  const [n, setN] = useState(0);
  const bar = useRef(null);
  useEffect(() => {
    let raf; let fontsOk = false; let done = false;
    const t0 = performance.now();
    const MIN = 1700;
    (document.fonts?.ready ?? Promise.resolve()).then(() => { fontsOk = true; });
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / MIN);
      const eased = 1 - Math.pow(1 - t, 3);
      const cap = fontsOk ? 100 : 92; // never reach 100 before fonts are actually ready
      const v = Math.min(cap, Math.round(eased * 100));
      setN(v);
      if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
      if (v >= 100 && !done) { done = true; setTimeout(onDone, 220); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div className="loader" role="status" aria-label={`Loading ${n} percent`}
      initial={{ y: '0%' }} exit={{ y: '-100%' }} transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}>
      <div className="flex flex-col justify-between p-[var(--pad)]">
        <div className="flex justify-between mono"><span>Digiflock Media</span><span>Bangalore · IN</span></div>
        <div>
          <div className="display text-vermilion" style={{ fontSize: 'clamp(7rem, 34vw, 30rem)', fontVariantNumeric: 'tabular-nums' }}>{String(n).padStart(3, '0')}</div>
        </div>
        <div>
          <p className="serif mb-4 text-[clamp(1.4rem,3vw,2.4rem)]">Operations, ordered.</p>
          <div className="h-[2px] w-full bg-bone/20"><div ref={bar} className="h-full origin-left bg-vermilion" style={{ transform: 'scaleX(0)' }} /></div>
        </div>
      </div>
    </motion.div>
  );
}
