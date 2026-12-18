import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { isFine, isReduced, useIntro } from '../lib/hooks';
import { scrollToTarget } from '../lib/scroll';
import { SCRAPS } from '../data/content';
import { MaskLines } from '../components/Text';
import Magnetic from '../components/Magnetic';
import { Roll } from '../components/Text';

const WIDTHS = [[70, 45], [85, 60], [55, 80], [90, 50], [65, 75], [80, 40], [50, 70], [75, 55], [60, 85], [95, 65], [45, 60], [72, 48]];
const PHASES = ['Scattered', 'Connecting', 'One system'];
const WIRE_COUNT = 17; // a 4×3 and a 3×4 grid both have exactly 17 neighbour links

function RawFace({ s }) {
  const pre = { whiteSpace: 'pre-line' };
  switch (s.kind) {
    case 'sheet':
      return <div className="scrap__face scrap__raw raw-sheet"><b>{s.title}</b>{s.lines.map((l) => <div key={l} style={{ whiteSpace: 'pre' }}>{l}</div>)}</div>;
    case 'chat':
      return <div className="scrap__face scrap__raw raw-chat">{s.text}<small>{s.meta}</small></div>;
    case 'note':
      return <div className="scrap__face scrap__raw raw-note">{s.text}</div>;
    case 'slip':
      return <div className="scrap__face scrap__raw raw-slip" style={pre}>{s.text}</div>;
    case 'diary':
      return <div className="scrap__face scrap__raw raw-diary" style={pre}>{s.text}</div>;
    default:
      return <div className="scrap__face scrap__raw raw-stamp"><span style={pre}>{s.text}</span></div>;
  }
}

export default function Hero() {
  const root = useRef(null);
  const intro = useRef(null);
  const { ready } = useIntro();
  const [phase, setPhase] = useState(0);

  useLayoutEffect(() => {
    const el = root.current;
    const reduced = isReduced();
    let T = [];
    let cols = 4;
    let iris = { x: 50, y: 50 };
    let amp = 1;
    let measureFn = null;
    const cleanups = [];

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const scraps = q('.scrap');
      const cards = q('.scrap__card');
      const parallax = q('.scrap__p');
      const slotEls = q('.slots > div');
      const wires = q('.wire');
      const curtain = q('.curtain')[0];

      // --- measure: slot targets, wire endpoints, iris origin (re-run on every ScrollTrigger refresh)
      const measure = () => {
        const sr = el.getBoundingClientRect();
        const centers = slotEls.map((s) => { const r = s.getBoundingClientRect(); return { x: r.left - sr.left + r.width / 2, y: r.top - sr.top + r.height / 2, w: r.width }; });
        T = scraps.map((s, i) => ({
          x: centers[i].x - (s.offsetLeft + s.offsetWidth / 2),
          y: centers[i].y - (s.offsetTop + s.offsetHeight / 2),
          sc: centers[i].w / s.offsetWidth,
        }));
        cols = centers.filter((c) => Math.abs(c.y - centers[0].y) < 4).length || 4;
        const links = [];
        for (let i = 0; i < 12; i += 1) {
          if (i % cols < cols - 1) links.push([i, i + 1]);
          if (i + cols < 12) links.push([i, i + cols]);
        }
        wires.forEach((w, k) => {
          const l = links[k];
          if (!l) { w.setAttribute('visibility', 'hidden'); return; }
          const a = centers[l[0]]; const b = centers[l[1]];
          const len = Math.hypot(b.x - a.x, b.y - a.y);
          w.setAttribute('x1', a.x); w.setAttribute('y1', a.y); w.setAttribute('x2', b.x); w.setAttribute('y2', b.y);
          w.setAttribute('visibility', 'visible');
          if (!reduced) gsap.set(w, { strokeDasharray: len, strokeDashoffset: len });
        });
        const c = centers[cols + 1] || centers[5];
        iris = { x: +((c.x / sr.width) * 100).toFixed(2), y: +((c.y / sr.height) * 100).toFixed(2) };
        if (!reduced) gsap.set(curtain, { clipPath: `circle(0% at ${iris.x}% ${iris.y}%)` });
      };
      measure();
      measureFn = measure;
      ScrollTrigger.addEventListener('refreshInit', measure);

      // --- initial chaos state
      scraps.forEach((s, i) => {
        gsap.set(s, { left: `${SCRAPS[i].pos[0]}%`, top: `${SCRAPS[i].pos[1]}%`, rotation: SCRAPS[i].rot });
      });

      if (reduced) {
        // Static, fully legible "assembled" composition — no pinning, no scrub.
        measure();
        gsap.set(scraps, { x: (i) => T[i].x, y: (i) => T[i].y, scale: (i) => T[i].sc, rotation: 0 });
        gsap.set(q('.scrap__raw'), { autoAlpha: 0 });
        gsap.set(q('.scrap__tidy'), { autoAlpha: 1 });
        gsap.set(el, { backgroundColor: '#0B0C0A' });
        gsap.set(q('.hero__ruled, .h1, .h1-cap, .curtain'), { autoAlpha: 0 });
        gsap.set(wires, { strokeDashoffset: 0 });
        gsap.set(q('.h2 .mask__in'), { yPercent: 0 });
        gsap.set(q('.h2-sub'), { autoAlpha: 1 });
        el.style.height = 'auto'; el.style.minHeight = '100svh';
        setPhase(2);
        window.__heroTheme = 'ink';
        window.dispatchEvent(new CustomEvent('navtheme', { detail: 'ink' }));
        return;
      }

      // --- the scroll choreography
      let lastPhase = 0; let lastTheme = 'bone';
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el, start: 'top top', end: '+=520%', pin: true, scrub: 0.9, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            amp = 1 - gsap.utils.clamp(0, 1, (p - 0.1) / 0.22);
            const ph = p < 0.17 ? 0 : p < 0.5 ? 1 : 2;
            if (ph !== lastPhase) { lastPhase = ph; setPhase(ph); }
            const theme = p > 0.28 && p < 0.875 ? 'ink' : 'bone';
            if (theme !== lastTheme) { lastTheme = theme; window.__heroTheme = theme; window.dispatchEvent(new CustomEvent('navtheme', { detail: theme })); }
            gsap.set(q('.hud-bar i'), { scaleX: p });
          },
        },
      });

      tl.to(q('.h1-cap'), { autoAlpha: 0, duration: 0.6 }, 0.1)
        .fromTo(scraps, { scale: 1, rotation: (i) => SCRAPS[i].rot }, { scale: 1.12, rotation: (i) => SCRAPS[i].rot * 1.7, duration: 1.7, ease: 'power1.inOut' }, 0)
        .to(q('.h1 .mask__in'), { yPercent: -125, stagger: 0.14, duration: 1.4, ease: 'power3.in' }, 0.5)
        .to(el, { backgroundColor: '#0B0C0A', duration: 2.4 }, 2.3)
        .to(q('.hero__ruled'), { autoAlpha: 0, duration: 1.6 }, 2.4)
        .fromTo(scraps,
          { x: 0, y: 0, scale: 1.12, rotation: (i) => SCRAPS[i].rot * 1.7 },
          { x: (i) => T[i].x, y: (i) => T[i].y, scale: (i) => T[i].sc, rotation: 0, duration: 3.2, ease: 'power3.inOut', stagger: { each: 0.15, from: 'random' }, immediateRender: false }, 2.2)
        .to(q('.scrap__raw'), { autoAlpha: 0, duration: 0.7, stagger: 0.07 }, 5.1)
        .to(q('.scrap__tidy'), { autoAlpha: 1, duration: 0.7, stagger: 0.07 }, 5.1)
        .to(wires, { strokeDashoffset: 0, duration: 1.5, stagger: 0.07 }, 6.2)
        .fromTo(q('.h2 .mask__in'), { yPercent: 118 }, { yPercent: 0, duration: 1.2, ease: 'power3.out' }, 6.5)
        .fromTo(q('.h2-sub'), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out' }, 7.3)
        .addLabel('settled', 8.4)
        .fromTo(curtain, { clipPath: () => `circle(0% at ${iris.x}% ${iris.y}%)` }, { clipPath: () => `circle(165% at ${iris.x}% ${iris.y}%)`, duration: 2.6, ease: 'power2.in' }, 10);

      // --- pointer parallax (depth-weighted), fades out as the scraps organise themselves
      if (isFine()) {
        const xs = parallax.map((p) => gsap.quickTo(p, 'x', { duration: 0.9, ease: 'power3' }));
        const ys = parallax.map((p) => gsap.quickTo(p, 'y', { duration: 0.9, ease: 'power3' }));
        const move = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          xs.forEach((fn, i) => fn(-nx * 70 * SCRAPS[i].depth * amp));
          ys.forEach((fn, i) => fn(-ny * 50 * SCRAPS[i].depth * amp));
        };
        el.addEventListener('pointermove', move);
        cleanups.push(() => el.removeEventListener('pointermove', move));
      }

      // --- intro: scraps drop onto the desk (runs when the loader is gone)
      gsap.set(cards, { opacity: 0 });
      intro.current = () => gsap.fromTo(cards,
        { y: () => -window.innerHeight * 1.05, rotation: () => gsap.utils.random(-28, 28), opacity: 0 },
        { y: 0, rotation: 0, opacity: 1, duration: 1.6, ease: 'back.out(1.05)', stagger: { each: 0.075, from: 'random' }, clearProps: 'transform,opacity' });
    }, el);

    return () => {
      if (measureFn) ScrollTrigger.removeEventListener('refreshInit', measureFn);
      cleanups.forEach((fn) => fn());
      ctx.revert();
      intro.current = null;
      window.__heroTheme = 'bone';
      window.dispatchEvent(new CustomEvent('navtheme', { detail: 'bone' }));
    };
  }, []);

  useEffect(() => { if (ready && intro.current) intro.current(); }, [ready]);

  return (
    <div data-nav-theme="hero">
      <section ref={root} id="top" className="hero" aria-label="Digiflock Media">
        <div className="hero__ruled" aria-hidden="true" />

        {/* hidden target grid — scraps travel into these slots */}
        <div className="slots" aria-hidden="true">{SCRAPS.map((s) => <div key={s.module} />)}</div>

        <svg className="absolute inset-0 h-full w-full pointer-events-none" aria-hidden="true">
          {Array.from({ length: WIRE_COUNT }, (_, i) => <line key={i} className="wire" stroke="#FF4B14" strokeWidth="2" visibility="hidden" />)}
        </svg>

        {SCRAPS.map((s, i) => (
          <div className="scrap" key={s.module} aria-hidden="true">
            <div className="scrap__p">
              <div className="scrap__card">
                <RawFace s={s} />
                <div className="scrap__face scrap__tidy">
                  <div className="tidy__top"><span>{s.module}</span><i className="tidy__dot" /></div>
                  <div className="tidy__lines"><i style={{ width: '100%' }} /><i style={{ width: `${WIDTHS[i][0]}%` }} /><i style={{ width: `${WIDTHS[i][1]}%` }} /></div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* phase 1 — the problem */}
        <h1 className="h1 hero__h1 display absolute left-[var(--pad)] right-[var(--pad)] top-1/2 -translate-y-1/2 pointer-events-none">
          <span className="sr-only">Digiflock Media builds custom software that automates your business operations.</span>
          <MaskLines on="intro" delay={0.5} stagger={0.12} lines={['Excel.', 'WhatsApp.', <>Scraps of <span className="serif" style={{ fontSize: '1.08em' }}>paper.</span></>]} aria-hidden="true" as="span" className="block" />
        </h1>
        <p className="h1-cap absolute left-[var(--pad)] bottom-[8svh] max-w-[22rem]">
          <span className="mono block opacity-60">(00) The reality</span>
          <span className="serif mt-2 block text-[1.7rem] leading-[1.05]">The work is happening. The system isn’t.</span>
        </p>

        {/* phase 2 — the answer */}
        <div className="h2-sub absolute left-[var(--pad)] right-[var(--pad)] bottom-[calc(6svh+17vw)] text-bone md:right-auto md:top-[15vh] md:bottom-auto md:max-w-[24vw]" style={{ visibility: 'hidden' }}>
          <p className="mono opacity-60">(01) Digiflock Media</p>
          <p className="mt-3 text-[1.15rem] leading-snug md:text-[1.35rem]" style={{ fontStretch: '90%', fontWeight: 500 }}>
            We build custom software that automates your business operations.
          </p>
          <div className="mt-5">
            <Magnetic>
              <button type="button" className="btn" data-cursor="Go" onClick={() => scrollToTarget('#services')}>
                <Roll>What we build</Roll><span aria-hidden="true">↓</span>
              </button>
            </Magnetic>
          </div>
        </div>
        <h2 className="h2 hero__h2 display absolute left-[var(--pad)] bottom-[4.5svh] text-bone">
          <span className="mask" style={{ paddingBottom: '0.3em', marginBottom: '-0.3em' }}><span className="mask__in">One <span className="serif text-vermilion" style={{ fontSize: '1.12em' }}>system.</span></span></span>
        </h2>

        {/* HUD */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between px-[var(--pad)] pb-3 pt-6 mono pointer-events-none" aria-hidden="true">
          <span className="phase text-current" style={{ color: phase === 0 ? '#0B0C0A' : '#E8E1CF' }}>
            {PHASES.map((p, i) => <i key={p} className={i <= phase ? 'on' : ''} />)}
            <span className="ml-2">{PHASES[phase]}</span>
          </span>
          <span className="hud-bar hidden h-[2px] w-[22vw] sm:block" style={{ color: phase === 0 ? '#0B0C0A' : '#E8E1CF', background: 'color-mix(in srgb, currentColor 20%, transparent)' }}><i className="block h-full origin-left bg-vermilion" style={{ transform: 'scaleX(0)' }} /></span>
          <span style={{ color: phase === 0 ? '#0B0C0A' : '#E8E1CF' }}>{phase === 0 ? 'Scroll to organise it' : phase === 1 ? 'Connecting the dots' : 'Keep scrolling'}</span>
        </div>

        <div className="curtain absolute inset-0 bg-bone" aria-hidden="true" style={{ clipPath: 'circle(0% at 50% 50%)', pointerEvents: 'none' }} />
      </section>
    </div>
  );
}
