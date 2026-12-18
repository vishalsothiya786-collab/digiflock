import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { isReduced } from '../lib/hooks';
import { PROCESS } from '../data/content';
import { MaskLines, Typewriter } from '../components/Text';

const THEMES = [
  { cls: 'bg-ink text-bone', nav: 'ink' }, { cls: 'bg-ledger text-bone', nav: 'ink' }, { cls: 'bg-vermilion text-ink', nav: 'vermilion' },
  { cls: 'bg-bone text-ink', nav: 'bone' }, { cls: 'bg-ledger text-bone', nav: 'ink' }, { cls: 'bg-ink text-bone', nav: 'ink' },
];

const Row = ({ i, children }) => <div className="art-row" style={{ '--i': i }}><span className="art-box" /><span className="text-[clamp(1.1rem,1.7vw,1.6rem)]" style={{ fontStretch: '90%', fontWeight: 600 }}>{children}</span></div>;
const Txt = ({ x, y, children }) => <text x={x} y={y} textAnchor="middle" fill="currentColor" stroke="none" fontFamily="JetBrains Mono" fontSize="11">{children}</text>;

const ARTS = [
  () => <div className="art">{['How do orders and bookings arrive today?', 'Who updates the sheet — and when?', 'Where does work get stuck?', 'What would a good week look like?'].map((q, i) => <Row key={q} i={i}>{q}</Row>)}</div>,
  () => (
    <svg viewBox="0 0 460 230" className="art w-full" fill="none" stroke="currentColor" strokeWidth="2" role="img" aria-label="Workflow map: enquiry, quote, approval, confirmation, with a revise loop">
      {[[4, 'ENQUIRY'], [124, 'QUOTE'], [244, 'APPROVED?'], [364, 'CONFIRM']].map(([x, l], i) => <g key={l}><rect className="draw" style={{ '--i': i * 0.6 }} x={x} y="30" width="92" height="50" /><Txt x={x + 46} y={60}>{l}</Txt></g>)}
      <path className="draw" style={{ '--i': 1 }} d="M96 55 H124 M216 55 H244 M336 55 H364" />
      <path className="draw" style={{ '--i': 3, stroke: '#FF4B14' }} d="M290 80 V150 H170 V80" /><Txt x={230} y={172}>NO → REVISE</Txt>
      <path className="draw" style={{ '--i': 3.4 }} d="M410 80 V200" /><Txt x={372} y={222}>PAYMENT + NOTIFY</Txt>
    </svg>
  ),
  () => (
    <div className="art grid grid-cols-[4rem_1fr] gap-3 p-3 shadow-[inset_0_0_0_2px_currentColor]" style={{ minHeight: '17rem' }}>
      <div className="grid content-start gap-2">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="blk h-5" style={{ '--i': i }} />)}</div>
      <div className="grid grid-rows-[2rem_5rem_1fr] gap-3"><div className="blk" style={{ '--i': 2 }} /><div className="grid grid-cols-3 gap-3">{[0, 1, 2].map((i) => <div key={i} className={`blk ${i === 1 ? 'blk--v' : ''}`} style={{ '--i': 3 + i }} />)}</div><div className="blk" style={{ '--i': 6 }} /></div>
    </div>
  ),
  () => <div className="art mono p-5 shadow-[inset_0_0_0_2px_currentColor]" style={{ textTransform: 'none', fontSize: '0.9rem', lineHeight: 1.7, minHeight: '14rem' }}><Typewriter speed={26} startAt="top 80%" lines={['POST /api/bookings', '  → check the slot is free', '  → save the booking', '  → notify the customer', '  → update the dashboard', '200 OK  ·  no re-typing']} /></div>,
  () => <div className="art">{['Real scenarios from your business', 'Roles and permissions checked', 'Your existing data imported', 'Team walked through the system'].map((q, i) => <Row key={q} i={i}>{q}</Row>)}<div className="fade-in mono mt-6 inline-flex items-center gap-3 bg-vermilion px-4 py-2 text-ink" style={{ '--i': 4.5 }}><span className="h-2.5 w-2.5 rounded-full bg-ink" /> Live</div></div>,
  () => (
    <div className="art">
      <svg viewBox="0 0 320 170" className="w-full" fill="none" stroke="currentColor" strokeWidth="2" role="img" aria-label="Continuous improvement loop: feedback, fix, release">
        <path className="draw" d="M70 40 H250 a40 40 0 0 1 0 90 H70 a40 40 0 0 1 0 -90 Z" /><path className="draw" style={{ '--i': 1.4, stroke: '#FF4B14' }} d="M236 28 L252 40 L236 52" />
        {[[70, 'FEEDBACK'], [160, 'FIX'], [250, 'RELEASE']].map(([x, l], i) => <g key={l} className="fade-in" style={{ '--i': 1 + i * 0.6 }}><circle cx={x} cy={i === 1 ? 130 : 40} r="5" fill="#FF4B14" stroke="none" /><Txt x={x} y={i === 1 ? 156 : 24}>{l}</Txt></g>)}
      </svg>
      <p className="serif mt-2 text-[clamp(1.3rem,2vw,1.9rem)]">…and around again.</p>
    </div>
  ),
];

export default function Process() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const bands = gsap.utils.toArray('.band');
      bands.forEach((b, i) => {
        ScrollTrigger.create({ trigger: b, start: 'top 62%', onEnter: () => b.classList.add('is-in'), onLeaveBack: () => b.classList.remove('is-in') });
        if (isReduced() || i === bands.length - 1) return;
        gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: bands[i + 1], start: 'top bottom', end: 'top top', scrub: true } })
          .to(b.querySelector('.band__in'), { scale: 0.9, yPercent: -4 }, 0).to(b.querySelector('.band__shade'), { opacity: 0.6 }, 0);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={root} aria-label="How we work">
      <div data-nav-theme="bone" className="bg-bone px-[var(--pad)] pb-[9vh] pt-[16vh] text-ink">
        <p className="mono mb-5">(06) How we work</p>
        <MaskLines as="h2" className="display text-[clamp(3.2rem,11vw,12rem)]" lines={['Six steps,', <>from <span className="serif text-vermilion" style={{ fontSize: '1.05em' }}>first call</span></>, 'to support.']} />
      </div>
      {PROCESS.map((s, i) => {
        const Art = ARTS[i];
        return (
          <article key={s.n} className={`band ${THEMES[i].cls}`} data-nav-theme={THEMES[i].nav} style={{ zIndex: i + 1 }}>
            <div className="band__in">
              <div className="mono col-span-full flex justify-between"><span>Step {s.n} / 06</span><span>{PROCESS[Math.min(i + 1, 5)].title.join(' ')} {i < 5 ? '↓' : ''}</span></div>
              <h3 className="display self-center text-[clamp(3.2rem,8.2vw,9.5rem)]">{s.title[0]}<br />{s.title[1]}</h3>
              <div className="self-center">{<Art />}</div>
              <span className="band__num display outline-text pointer-events-none absolute -bottom-[3vw] right-[2vw] opacity-[0.22]" aria-hidden="true">{s.n}</span>
              <p className="col-span-full mt-4 max-w-xl text-[clamp(1.05rem,1.5vw,1.4rem)] leading-snug" style={{ fontStretch: '92%', fontWeight: 500 }}>{s.text}</p>
            </div>
            <div className="band__shade" />
          </article>
        );
      })}
    </section>
  );
}
