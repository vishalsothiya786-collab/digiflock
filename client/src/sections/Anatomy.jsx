import { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap } from '../lib/gsap';
import { useReducedMotion } from '../lib/hooks';
import { LAYERS } from '../data/content';
import { MaskLines } from '../components/Text';

/** Exploded system diagram (CSS 3D). Scroll separates the layers and steps through them; drag rotates; hover inspects. */
export default function Anatomy() {
  const root = useRef(null);
  const plates = useRef(null);
  const tilt = useRef(null);
  const spin = useRef(null);
  const drag = useRef(null);
  const rig = useRef(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(null);
  const [picked, setPicked] = useState(null);
  const shown = hover ?? picked ?? active;
  const L = LAYERS[shown];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(tilt.current, { rotationX: 62 });
      gsap.set(spin.current, { rotationZ: -38 });
      if (reduced) { gsap.set(plates.current, { '--gap': '74px' }); return; }
      gsap.set(plates.current, { '--gap': '6px' });
      let last = 0;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: '+=330%', pin: true, scrub: 0.8, anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            const k = p < 0.22 ? 0 : Math.min(LAYERS.length - 1, Math.floor(((p - 0.22) / 0.78) * LAYERS.length));
            if (k !== last) { last = k; setActive(k); setPicked(null); }
            gsap.set('.spread-bar', { scaleX: Math.min(1, p / 0.22) });
          },
        },
      });
      tl.to(plates.current, { '--gap': '86px', duration: 2.2, ease: 'power2.inOut' }, 0).to(spin.current, { rotationZ: -2, duration: 10 }, 0);
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  // drag to rotate (horizontal = spin, vertical = tilt)
  useLayoutEffect(() => {
    const el = rig.current;
    const sz = gsap.quickTo(drag.current, 'rotationZ', { duration: 0.5, ease: 'power3' });
    const tx = gsap.quickTo(tilt.current, 'rotationX', { duration: 0.5, ease: 'power3' });
    let down = null; let rz = 0; let rx = 62;
    const pd = (e) => { down = { x: e.clientX, y: e.clientY, rz, rx }; el.setPointerCapture?.(e.pointerId); };
    const pm = (e) => {
      if (!down) return;
      rz = down.rz + (e.clientX - down.x) * 0.45;
      rx = gsap.utils.clamp(30, 80, down.rx - (e.clientY - down.y) * 0.2);
      sz(rz); tx(rx);
    };
    const pu = () => { down = null; };
    el.addEventListener('pointerdown', pd); el.addEventListener('pointermove', pm); el.addEventListener('pointerup', pu); el.addEventListener('pointercancel', pu);
    return () => { el.removeEventListener('pointerdown', pd); el.removeEventListener('pointermove', pm); el.removeEventListener('pointerup', pu); el.removeEventListener('pointercancel', pu); };
  }, []);

  return (
    <div data-nav-theme="bone">
      <section ref={root} id="anatomy" className={`blueprint relative text-ink ${reduced ? 'py-[10vh]' : 'h-screen overflow-hidden'}`} aria-label="Anatomy of a system">
        <div className="grid h-full grid-rows-[auto_1fr] gap-4 px-[var(--pad)] pb-6 pt-24 md:grid-cols-[0.95fr_1.1fr] md:grid-rows-1 md:gap-10 md:pt-28" style={reduced ? { minHeight: '90vh' } : undefined}>
          <div className="order-2 flex flex-col justify-between md:order-1">
            <div className="hidden md:block">
              <p className="mono mb-3">(05) Anatomy of a system</p>
              <MaskLines as="h2" className="display text-[clamp(2.6rem,5.4vw,6rem)]" lines={['Five layers.', <>One <span className="serif text-vermilion" style={{ fontSize: '1.08em' }}>business.</span></>]} />
            </div>
            <div className="min-h-[10.5rem] md:min-h-[17rem]">
              <p className="mono mb-2 flex gap-4 text-vermilion"><span>Layer {String(shown + 1).padStart(2, '0')} / 05</span></p>
              <AnimatePresence mode="wait">
                <motion.div key={shown} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                  <h3 className="display text-[clamp(2.4rem,5vw,5.4rem)]">{L.name}</h3>
                  <p className="mt-3 max-w-md text-[1.05rem] leading-snug md:text-[1.2rem]" style={{ fontStretch: '92%', fontWeight: 500 }}>{L.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">{L.tech.map((t) => <li key={t} className="chip" style={{ fontSize: '0.66rem' }}>{t}</li>)}</ul>
                </motion.div>
              </AnimatePresence>
            </div>
            <div>
              <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Select a layer">
                {LAYERS.map((l, i) => <button key={l.name} type="button" className="chip" aria-pressed={shown === i} onClick={() => setPicked(i)} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>{String(i + 1).padStart(2, '0')} {l.name}</button>)}
              </div>
              <div className="mono flex items-center gap-4"><span>Spread</span><div className="meter flex-1"><i className="spread-bar" /></div><span className="hidden sm:inline">Drag the model to rotate</span></div>
            </div>
          </div>

          <div ref={rig} className="rig3d relative order-1 min-h-[42vh] md:order-2" data-cursor="Drag" aria-label="Interactive exploded diagram of a software system. Drag to rotate.">
            <div ref={tilt} className="tilt"><div ref={spin} className="spin"><div ref={drag} className="spin">
              <div ref={plates} className="plates">
                {[[0, 0], [100, 0], [0, 100], [100, 100]].map(([x, y]) => <i key={`${x}${y}`} className="rod" style={{ left: `${x}%`, top: `${y}%` }} />)}
                {LAYERS.map((l, k) => (
                  <div key={l.name} className="plate" style={{ '--i': LAYERS.length - 1 - k }} data-active={shown === k} data-dim={shown !== k}
                    onPointerEnter={() => setHover(k)} onPointerLeave={() => setHover(null)}>
                    <div className="plate__grid" />
                    <div className="mono relative flex justify-between"><span>0{k + 1}</span><span>{l.name}</span></div>
                    <div className="relative flex flex-wrap gap-1">{l.tech.slice(0, 2).map((t) => <span key={t} className="mono bg-ink px-1.5 py-0.5 text-bone" style={{ fontSize: '0.55rem' }}>{t}</span>)}</div>
                  </div>
                ))}
              </div>
            </div></div></div>
          </div>
        </div>
      </section>
    </div>
  );
}
