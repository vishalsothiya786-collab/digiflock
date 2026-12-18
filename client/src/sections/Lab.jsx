import { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, AnimatePresence } from 'motion/react';
import { ScrollTrigger } from '../lib/gsap';
import { LAB } from '../data/content';
import { MaskLines } from '../components/Text';

const seed = (cfg, base = 0) => cfg.seed.map(([title, sub, stage], i) => ({ id: base + i, title, sub, stage }));
const stamp = () => new Date().toLocaleTimeString('en-GB', { hour12: false, timeZone: 'Asia/Kolkata' });

/** A genuinely working concept: move items through stages, switch rules on/off, watch the automation react. All data is fictional. */
export default function Lab() {
  const [key, setKey] = useState('events');
  const cfg = LAB[key];
  const nid = useRef(100);
  const more = useRef(0);
  const [cards, setCards] = useState(() => seed(LAB.events));
  const [rules, setRules] = useState({ a: true, b: true, c: true });
  const [log, setLog] = useState([]);

  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 150); return () => clearTimeout(t); }, []);

  const push = (entries) => setLog((l) => [...entries.map((e) => ({ id: nid.current++, t: stamp(), ...e })), ...l].slice(0, 6));
  const fire = (stage) => cfg.rules.filter((r) => r.on === stage && rules[r.id]).map((r) => ({ kind: 'AUTO', text: `${r.log} (simulated)` }));

  const switchTo = (k) => { setKey(k); setCards(seed(LAB[k], nid.current)); nid.current += 10; setRules({ a: true, b: true, c: true }); setLog([]); more.current = 0; };
  const advance = (c) => {
    if (c.stage >= 3) return;
    setCards((cs) => cs.map((x) => (x.id === c.id ? { ...x, stage: x.stage + 1 } : x)));
    push([...fire(c.stage + 1).reverse(), { kind: 'MOVE', text: `${c.title.replace('Sample ', '')} → ${cfg.stages[c.stage + 1]}` }]);
  };
  const add = () => {
    const title = cfg.more[more.current % cfg.more.length]; more.current += 1;
    setCards((cs) => [...cs, { id: nid.current++, title, sub: 'Just added', stage: 0 }]);
    push([...fire(0).reverse(), { kind: 'NEW', text: `${title.replace('Sample ', '')} created in ${cfg.stages[0]}` }]);
  };

  return (
    <section id="lab" data-nav-theme="bone" className="bg-bone px-[var(--pad)] pb-[14vh] pt-[16vh] text-ink">
      <div className="mb-10 grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
        <div>
          <p className="mono mb-4">(07) Concept lab</p>
          <MaskLines as="h2" className="display text-[clamp(3rem,8.6vw,9.5rem)]" lines={['Try the kind', <>of system we <span className="serif text-vermilion" style={{ fontSize: '1.06em' }}>build.</span></>]} />
        </div>
        <p className="max-w-md text-lg leading-snug" style={{ fontStretch: '92%', fontWeight: 500 }}>A small working sketch — pick an industry, move work through its stages and watch the rules react. It is a concept, not a client project, and every name in it is made up.</p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Choose an industry for the demo">
        {Object.entries(LAB).map(([k, v]) => <button key={k} type="button" className="chip" aria-pressed={key === k} onClick={() => switchTo(k)}>{v.label}</button>)}
        <span className="mono ml-auto bg-vermilion px-3 py-2">Concept · sample data</span>
      </div>

      <div className="bg-ink text-bone shadow-[0.7rem_0.7rem_0_#FF4B14]">
        <div className="mono flex justify-between border-b border-bone/25 px-4 py-3"><span>ops-board / {cfg.label}</span><span className="text-vermilion">● running</span></div>
        <div className="grid gap-0 lg:grid-cols-[1fr_19rem]">
          <LayoutGroup>
            <div className="grid grid-cols-2 gap-2 p-3 md:grid-cols-4">
              {cfg.stages.map((st, si) => (
                <div key={st} className="min-h-[9rem] bg-bone/[0.06] p-2" aria-label={`${st} column`}>
                  <p className="mono mb-2 flex justify-between"><span>{st}</span><span className="opacity-60">{cards.filter((c) => c.stage === si).length}</span></p>
                  <div className="grid gap-2">
                    {cards.filter((c) => c.stage === si).map((c) => (
                      <motion.div layout layoutId={`c${c.id}`} key={c.id} transition={{ type: 'spring', stiffness: 380, damping: 34 }} className="lab-card text-ink">
                        <p className="text-[0.92rem] font-bold leading-tight" style={{ fontStretch: '88%' }}>{c.title}</p>
                        <p className="mono mt-1 opacity-60" style={{ fontSize: '0.6rem' }}>{c.sub}</p>
                        {c.stage < 3
                          ? <button type="button" className="mono mt-2 w-full bg-ink px-2 py-1.5 text-left text-bone transition-colors hover:bg-vermilion hover:text-ink" onClick={() => advance(c)} aria-label={`Move ${c.title} to ${cfg.stages[c.stage + 1]}`}>→ {cfg.stages[c.stage + 1]}</button>
                          : <p className="mono mt-2 text-vermilion">✓ complete</p>}
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </LayoutGroup>

          <aside className="grid content-start gap-5 border-t border-bone/25 p-4 lg:border-l lg:border-t-0">
            <div>
              <p className="mono mb-3 text-vermilion">Automation rules</p>
              <ul className="grid gap-3">
                {cfg.rules.map((r) => (
                  <li key={r.id} className="flex items-start gap-3">
                    <button type="button" role="switch" aria-checked={rules[r.id]} aria-label={r.text} className="toggle mt-0.5" onClick={() => setRules((x) => ({ ...x, [r.id]: !x[r.id] }))} />
                    <span className="text-[0.9rem] leading-snug opacity-90">When <b className="text-vermilion">{cfg.stages[r.on]}</b>: {r.text.charAt(0).toLowerCase() + r.text.slice(1)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono mb-2 text-vermilion">Activity</p>
              <ul className="mono grid gap-1.5 normal-case" style={{ textTransform: 'none', fontSize: '0.68rem', minHeight: '8rem' }} aria-live="polite">
                <AnimatePresence initial={false}>
                  {log.length === 0 && <li className="opacity-50">Move a card to see the system react.</li>}
                  {log.map((l) => <motion.li key={l.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} layout><span className="opacity-50">{l.t}</span> <b className={l.kind === 'AUTO' ? 'text-vermilion' : ''}>{l.kind}</b> {l.text}</motion.li>)}
                </AnimatePresence>
              </ul>
            </div>
            <div className="flex gap-2">
              <button type="button" className="btn" onClick={add}>+ New {cfg.noun}</button>
              <button type="button" className="btn btn--ghost" onClick={() => switchTo(key)}>Reset</button>
            </div>
          </aside>
        </div>
      </div>
      <p className="mono mt-5 opacity-70">Case studies will be published here with each client’s permission.</p>
    </section>
  );
}
