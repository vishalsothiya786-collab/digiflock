import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES } from '../data/content';
import { MaskLines, Roll } from '../components/Text';
import { PREVIEWS } from '../components/Previews';
import { TLink } from '../lib/transition';
import Magnetic from '../components/Magnetic';

export default function Services() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(0);
  const Preview = PREVIEWS[SERVICES[active].id];

  return (
    <section id="services" data-nav-theme="vermilion" className="relative bg-vermilion px-[var(--pad)] pb-[14vh] pt-[16vh] text-ink">
      <div className="mb-10 flex items-end justify-between gap-6">
        <MaskLines as="h2" className="display text-[clamp(3.4rem,11vw,12rem)]" lines={['What we', <>build<span className="serif" style={{ fontSize: '1.05em' }}>.</span></>]} />
        <p className="mono hidden pb-3 text-right sm:block">(03) Seven kinds of system<br />Hover to preview · click to open</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr]">
        <ul className="svc-list" data-has-active="true">
          {SERVICES.map((s, i) => (
            <li key={s.id}>
              <button type="button" className="svc-row" data-active={active === i} aria-expanded={open === i} aria-controls={`svc-${s.id}`}
                onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => { setActive(i); setOpen(open === i ? -1 : i); }}>
                <span className="mono">0{i + 1}</span>
                <span className="display">{s.title}</span>
                <span className="flex items-center gap-4"><span className="mono hidden sm:block">{s.tag}</span><i className="svc-plus" aria-hidden="true" /></span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div id={`svc-${s.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                    <div className="grid gap-6 pb-8 pl-[3.2rem] pt-3 md:grid-cols-2">
                      <p className="text-lg leading-snug" style={{ fontStretch: '90%', fontWeight: 500 }}>{s.desc}</p>
                      <ul className="grid gap-1.5">{s.bullets.map((b) => <li key={b} className="flex gap-3 border-b border-ink/30 pb-1.5"><span className="text-bone">+</span>{b}</li>)}</ul>
                      <div className="lg:hidden md:col-span-2" aria-hidden="true"><Preview /></div>
                      <div className="md:col-span-2"><Magnetic><TLink to="/#contact" className="btn btn--ink" data-cursor="Talk"><Roll>Discuss this</Roll><span aria-hidden="true">→</span></TLink></Magnetic></div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
          <li className="border-t-[1.5px] border-ink" />
        </ul>

        <div className="relative hidden lg:block">
          <div className="sticky top-[18vh]">
            <p className="mono mb-3">Preview — {SERVICES[active].title}</p>
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ clipPath: 'inset(0 0 100% 0)', y: 20 }} animate={{ clipPath: 'inset(0 0 0% 0)', y: 0 }} exit={{ clipPath: 'inset(100% 0 0 0)' }} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}>
                <Preview />
              </motion.div>
            </AnimatePresence>
            {open !== active && <p className="serif mt-8 max-w-sm text-[1.6rem] leading-[1.1]">{SERVICES[active].desc}</p>}
            <p className="mono mt-4 opacity-70">Schematic illustration — not a client screenshot.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
