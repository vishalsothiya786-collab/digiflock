import { useLayoutEffect, useRef } from 'react';
import { ScrollTrigger } from '../lib/gsap';
import { ScrubWords } from '../components/Text';
import { MaskLines } from '../components/Text';
import { TLink } from '../lib/transition';
import { Roll } from '../components/Text';
import { PROBLEMS } from '../data/content';

/** Tiny UI "capsules" that sit inside the sentence and switch on as you read past them. */
function Cap({ kind }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const st = ScrollTrigger.create({ trigger: ref.current, start: 'top 72%', onEnter: () => ref.current.classList.add('on'), onLeaveBack: () => ref.current.classList.remove('on') });
    return () => st.kill();
  }, []);
  if (kind === 'tick') return <span ref={ref} className="cap cap--tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>;
  if (kind === 'bars') return <span ref={ref} className="cap cap--bars" aria-hidden="true"><i /><i /><i /><i /></span>;
  if (kind === 'cal') return <span ref={ref} className="cap cap--cal" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</span>;
  return <span ref={ref} className="cap cap--toggle" aria-hidden="true" />;
}

export default function Statement() {
  return (
    <section id="about" data-nav-theme="bone" className="relative bg-bone px-[var(--pad)] pb-[16vh] pt-[18vh] text-ink">
      <div className="mb-10 flex items-baseline justify-between mono"><span>(01) What we do</span><span className="hidden sm:block">Software, not websites</span></div>
      <ScrubWords className="text-[clamp(2.1rem,5.9vw,6.6rem)] font-semibold leading-[1.02] tracking-[-0.025em]" start="top 82%" end="bottom 62%">
        We build the <Cap kind="toggle" /> software behind your business — the{' '}
        <span className="serif text-vermilion">bookings</span>, <span className="serif text-vermilion">orders</span>, <span className="serif text-vermilion">invoices</span> and <span className="serif text-vermilion">follow-ups</span> <Cap kind="bars" /> that keep it running — so your team stops chasing work and starts <Cap kind="tick" /> doing it.
      </ScrubWords>

      <div className="mt-[14vh] grid gap-10 md:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="mono mb-4">(02) Where it starts</p>
          <MaskLines className="display text-[clamp(2.4rem,6vw,6rem)]" lines={['Most operations', <>run on <span className="serif" style={{ fontSize: '1.1em' }}>workarounds.</span></>]} />
        </div>
        <ul className="self-end">
          {PROBLEMS.map((p, i) => (
            <li key={p} className="group flex items-baseline justify-between border-t-[1.5px] border-ink py-3" style={{ fontStretch: '85%', fontWeight: 700 }}>
              <span className="mono opacity-50">0{i + 1}</span>
              <span className="text-[clamp(1.4rem,2.6vw,2.6rem)] uppercase tracking-tight">{p}</span>
              <span className="serif text-[1.6rem] text-vermilion opacity-0 transition-opacity duration-300 group-hover:opacity-100">→ one system</span>
            </li>
          ))}
          <li className="border-t-[1.5px] border-ink pt-6">
            <TLink to="/#services" className="btn btn--ink" data-cursor="Go"><Roll>See what we build</Roll><span aria-hidden="true">↓</span></TLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
