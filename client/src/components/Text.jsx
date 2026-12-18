import { Children, cloneElement, isValidElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { isReduced, useIntro } from '../lib/hooks';

/**
 * Masked line reveal — each line slides up out of its own clipping mask.
 * on="view"  → plays once when scrolled into view
 * on="intro" → waits for the loader to finish (hero headline)
 */
export function MaskLines({ lines, as: Tag = 'div', className = '', lineClass = '', on = 'view', delay = 0, stagger = 0.09, duration = 1.15, start = 'top 88%', ...rest }) {
  const ref = useRef(null);
  const play = useRef(null);
  const { ready } = useIntro();

  useLayoutEffect(() => {
    if (isReduced()) return undefined;
    const ctx = gsap.context(() => {
      const inners = ref.current.querySelectorAll('.mask__in');
      gsap.set(inners, { yPercent: 118 });
      const run = () => gsap.to(inners, { yPercent: 0, duration, stagger, delay, ease: 'expo.out' });
      if (on === 'intro') play.current = run;
      else ScrollTrigger.create({ trigger: ref.current, start, once: true, onEnter: run });
    }, ref);
    return () => { ctx.revert(); play.current = null; };
  }, [on, delay, stagger, duration, start]);

  useEffect(() => {
    if (on === 'intro' && ready && play.current) play.current();
  }, [ready, on]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {lines.map((l, i) => (
        <span className="mask" key={i}><span className={`mask__in ${lineClass}`}>{l}</span></span>
      ))}
    </Tag>
  );
}

/** Words fade from ghost to solid as you scroll through the paragraph. Accepts strings and inline elements. */
export function ScrubWords({ children, className = '', start = 'top 80%', end = 'bottom 55%' }) {
  const ref = useRef(null);
  const tokens = []; // { node, glue } — glue = no space before this token (punctuation directly after a word)
  let prevEndsSpace = true;
  Children.forEach(children, (c, ci) => {
    if (typeof c === 'string') {
      const words = c.split(/\s+/).filter(Boolean);
      words.forEach((w, wi) => {
        const glue = wi === 0 && !/^\s/.test(c) && !prevEndsSpace && tokens.length > 0;
        tokens.push({ node: <span className="sw" key={`${ci}-${wi}`}>{w}</span>, glue });
      });
      prevEndsSpace = /\s$/.test(c);
    } else if (isValidElement(c)) {
      tokens.push({ node: <span className="sw" key={`e${ci}`}>{c}</span>, glue: !prevEndsSpace && tokens.length > 0 });
      prevEndsSpace = false;
    }
  });
  useLayoutEffect(() => {
    if (isReduced()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current.querySelectorAll('.sw'), { opacity: 0.13 }, {
        opacity: 1, ease: 'none', stagger: 0.18,
        scrollTrigger: { trigger: ref.current, start, end, scrub: 0.6 },
      });
    }, ref);
    return () => ctx.revert();
  }, [start, end]);
  return (
    <p ref={ref} className={className}>
      {tokens.map((t, i) => [i > 0 && !t.glue ? ' ' : null, t.node])}
    </p>
  );
}

/** Characters roll upward on hover of the nearest link/button (pure CSS, see .roll). */
export function Roll({ children, className = '' }) {
  const s = String(children);
  return (
    <span className={`roll ${className}`}>
      <span className="sr-only">{s}</span>
      <span aria-hidden="true">
        {[...s].map((c, i) => {
          const ch = c === ' ' ? '\u00A0' : c;
          return <span key={i} className="roll__c" style={{ '--i': i }} data-c={ch}>{ch}</span>;
        })}
      </span>
    </span>
  );
}

const GLYPHS = '▮▯/\\<>_-+=*#01';
/** Text scramble → resolves left to right. Triggered on hover of itself/parent link, or when scrolled into view. */
export function Scramble({ text, className = '', trigger = 'hover', as: Tag = 'span' }) {
  const ref = useRef(null);
  useEffect(() => {
    if (isReduced()) return undefined;
    const el = ref.current;
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      const dur = 650;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        el.textContent = [...text].map((c, i) => (c === ' ' || i < p * text.length * 1.15 ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
        if (p < 1) raf = requestAnimationFrame(step); else el.textContent = text;
      };
      raf = requestAnimationFrame(step);
    };
    if (trigger === 'view') {
      const st = ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: run });
      return () => { st.kill(); cancelAnimationFrame(raf); };
    }
    const host = el.closest('a,button') || el;
    host.addEventListener('pointerenter', run);
    host.addEventListener('focus', run);
    return () => { host.removeEventListener('pointerenter', run); host.removeEventListener('focus', run); cancelAnimationFrame(raf); };
  }, [text, trigger]);
  return <Tag ref={ref} className={className}>{text}</Tag>;
}

/** Types lines one after another once the block scrolls into view. Full text is available to screen readers. */
export function Typewriter({ lines, className = '', speed = 22, startAt = 'top 85%' }) {
  const ref = useRef(null);
  const [out, setOut] = useState(() => (isReduced() ? lines : lines.map(() => '')));
  const [active, setActive] = useState(-1);
  useEffect(() => {
    if (isReduced()) return undefined;
    let timer;
    const st = ScrollTrigger.create({
      trigger: ref.current, start: startAt, once: true,
      onEnter: () => {
        let l = 0; let c = 0;
        setActive(0);
        timer = setInterval(() => {
          c += 1;
          setOut((prev) => prev.map((s, i) => (i === l ? lines[l].slice(0, c) : s)));
          if (c >= lines[l].length) {
            l += 1; c = 0;
            if (l >= lines.length) { clearInterval(timer); setActive(-1); } else setActive(l);
          }
        }, speed);
      },
    });
    return () => { st.kill(); clearInterval(timer); };
  }, [lines, speed, startAt]);
  return (
    <div ref={ref} className={className}>
      <span className="sr-only">{lines.join('. ')}</span>
      <div aria-hidden="true">
        {out.map((s, i) => <div key={i} className={active === i ? 'caret' : ''} style={{ minHeight: '1.4em' }}>{s}</div>)}
      </div>
    </div>
  );
}
