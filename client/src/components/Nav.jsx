import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS, INDUSTRIES, CONTACT } from '../data/content';
import { TLink, useGo } from '../lib/transition';
import Magnetic from './Magnetic';
import { Roll, Scramble } from './Text';

function Clock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="mono hidden tabular-nums md:inline" aria-hidden="true">BLR {t} IST</span>;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('bone');
  const go = useGo();
  const heroTheme = useRef(typeof window !== 'undefined' && window.__heroTheme ? window.__heroTheme : 'bone');
  const first = useRef(null);

  // Theme follows whichever [data-nav-theme] block sits under the bar. The pinned hero reports its own theme.
  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      const y = 44;
      let found = null;
      document.querySelectorAll('[data-nav-theme]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) found = el.dataset.navTheme;
      });
      if (found === 'hero') found = heroTheme.current;
      if (found) setTheme(found);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick); };
    const onHero = (e) => { heroTheme.current = e.detail; onScroll(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('navtheme', onHero);
    const t = setInterval(onScroll, 600); // lazy sections mount late; cheap re-check
    onScroll();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); window.removeEventListener('navtheme', onHero); clearInterval(t); cancelAnimationFrame(raf); };
  }, []);

  // Menu: lock scroll, Esc to close, move focus in
  useEffect(() => {
    if (!open) return undefined;
    window.__lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    setTimeout(() => first.current?.focus(), 350);
    return () => { window.__lenis?.start(); document.documentElement.style.overflow = ''; window.removeEventListener('keydown', esc); };
  }, [open]);

  const choose = (to) => { setOpen(false); setTimeout(() => go(to), 450); };
  const dark = open ? 'ink' : theme;

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="nav" data-theme={dark} style={{ zIndex: open ? 210 : 120 }}>
        <TLink to="/" className="nav__logo" aria-label="Digiflock Media — home" data-cursor="Home" onClick={() => setOpen(false)}>digiflock<i /></TLink>
        <Clock />
        <div className="col-start-3 flex items-center justify-self-end gap-5 sm:gap-8">
          <span className="hidden sm:block">
            <Magnetic strength={0.25}>
              <a href="/#contact" className="mono underline decoration-vermilion decoration-2 underline-offset-[6px]" onClick={(e) => { e.preventDefault(); choose('/#contact'); }}>
                <Roll>Start a project</Roll>
              </a>
            </Magnetic>
          </span>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            <span>{open ? 'Close' : 'Menu'}</span><span className="menu-btn__bars" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div id="menu" role="dialog" aria-modal="true" aria-label="Site menu" className="fixed inset-0 z-[200] overflow-y-auto bg-ink text-bone"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            <div className="grid min-h-full gap-10 px-[var(--pad)] pb-10 pt-28 lg:grid-cols-[1.6fr_1fr]">
              <nav aria-label="Primary">
                <ul>
                  {NAV_LINKS.map((l, i) => (
                    <li key={l.to} className="overflow-hidden">
                      <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ duration: 0.8, delay: 0.25 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}>
                        <a ref={i === 0 ? first : null} href={l.to} className="menu-link display" onClick={(e) => { e.preventDefault(); choose(l.to); }}>
                          <sup>{l.n}</sup><Roll>{l.label}</Roll>
                        </a>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>
              <motion.aside initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.6, duration: 0.6 }} className="flex flex-col justify-between gap-10 lg:pt-6">
                <div>
                  <p className="mono mb-4 text-vermilion">Eight industries</p>
                  <ul className="grid gap-2">
                    {INDUSTRIES.map((x, i) => (
                      <li key={x.slug}>
                        <TLink to={`/industries/${x.slug}`} className="group flex items-baseline gap-4 text-xl" style={{ fontStretch: '90%', fontWeight: 600 }} onClick={() => setOpen(false)}>
                          <span className="mono w-6 opacity-50">{String(i + 1).padStart(2, '0')}</span>
                          <Scramble text={x.name} />
                        </TLink>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mono grid gap-1 opacity-80">
                  <span>{CONTACT.city}</span>
                  <a href={`mailto:${CONTACT.email}`} className="hover:text-vermilion">{CONTACT.email}</a>
                </div>
              </motion.aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
