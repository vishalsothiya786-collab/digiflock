import { useEffect, useRef } from 'react';
import { CONTACT, NAV_LINKS } from '../data/content';
import { TLink } from '../lib/transition';
import { isFine, isReduced } from '../lib/hooks';

const WORD = 'digiflock'.split('');

/** Cursor-reactive wordmark: each letter's weight and width follow pointer proximity (variable-font axes — no WebGL needed). */
function Wordmark() {
  const root = useRef(null);
  useEffect(() => {
    if (isReduced()) return undefined;
    const letters = [...root.current.children];
    const base = () => letters.forEach((l) => { l.style.fontWeight = 300; l.style.fontStretch = '75%'; });
    base();
    let raf = 0; let pos = null;
    const draw = () => {
      raf = 0;
      if (!pos) { base(); return; }
      letters.forEach((l) => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(pos.x - (r.left + r.width / 2), (pos.y - (r.top + r.height / 2)) * 0.6);
        const k = Math.max(0, 1 - d / 340);
        l.style.fontWeight = Math.round(300 + 500 * k);
        l.style.fontStretch = `${75 + 25 * k}%`;
        l.style.color = k > 0.55 ? '#FF4B14' : '';
      });
    };
    const move = (e) => { pos = { x: e.clientX, y: e.clientY }; if (!raf) raf = requestAnimationFrame(draw); };
    const leave = () => { pos = null; if (!raf) raf = requestAnimationFrame(draw); letters.forEach((l) => { l.style.color = ''; }); };
    const el = root.current.parentElement;
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="px-[var(--pad)]" data-cursor={isFine() ? 'Hover' : undefined}>
      <div ref={root} className="wordmark display" aria-hidden="true">{WORD.map((c, i) => <span key={i}>{c}</span>)}</div>
      <span className="sr-only">Digiflock Media</span>
    </div>
  );
}

export default function Footer() {
  return (
    <footer data-nav-theme="ink" className="relative overflow-hidden bg-ink pb-6 pt-20 text-bone">
      <div className="mb-14 grid gap-10 px-[var(--pad)] md:grid-cols-[1.4fr_1fr_1fr]">
        <p className="serif max-w-md text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.08]">Custom software that automates your business operations.</p>
        <nav aria-label="Footer">
          <p className="mono mb-3 text-vermilion">Explore</p>
          <ul className="grid gap-1.5">{NAV_LINKS.map((l) => <li key={l.to}><TLink to={l.to} className="hover:text-vermilion" style={{ fontStretch: '90%', fontWeight: 500 }}>{l.label}</TLink></li>)}</ul>
        </nav>
        <div className="mono grid content-start gap-1.5">
          <p className="mb-2 text-vermilion">Say hello</p>
          <span>{CONTACT.city}</span>
          <a href={`mailto:${CONTACT.email}`} className="hover:text-vermilion">{CONTACT.email}</a>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="hover:text-vermilion">{CONTACT.phone}</a>
        </div>
      </div>
      <Wordmark />
      <div className="mono mt-6 flex flex-wrap justify-between gap-2 px-[var(--pad)] opacity-60">
        <span>© {new Date().getFullYear()} Digiflock Media</span>
        <span>Built in Bangalore, India</span>
      </div>
    </footer>
  );
}
