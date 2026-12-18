import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { useMedia, useReducedMotion } from '../lib/hooks';
import { scrollToTarget } from '../lib/scroll';
import { INDUSTRIES } from '../data/content';
import { POSTERS } from '../components/Posters';
import { MaskLines, Scramble } from '../components/Text';
import { TLink } from '../lib/transition';

export default function Industries() {
  const root = useRef(null);
  const track = useRef(null);
  const st = useRef(null);
  const [idx, setIdx] = useState(0);
  const small = useMedia('(max-width: 767px)');
  const reduced = useReducedMotion();
  const native = small || reduced;

  useLayoutEffect(() => {
    if (native) return undefined;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.ind-panel');
      const dist = () => Math.max(0, track.current.scrollWidth - window.innerWidth);
      let last = 0;
      const tween = gsap.to(track.current, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (self) => {
            const x = gsap.getProperty(track.current, 'x');
            let best = 0; let bd = 1e9;
            panels.forEach((p, i) => { const d = Math.abs(p.offsetLeft + p.offsetWidth / 2 + x - window.innerWidth / 2); if (d < bd) { bd = d; best = i; } });
            if (best !== last) { last = best; setIdx(best); }
            gsap.set('.ind-meter i', { scaleX: self.progress });
          },
        },
      });
      st.current = tween.scrollTrigger;
      panels.forEach((p) => {
        gsap.fromTo(p.querySelector('.ind-poster > div'), { xPercent: -9 }, { xPercent: 9, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
        gsap.fromTo(p.querySelector('.ind-num'), { xPercent: 25 }, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, [native]);

  const jump = (i) => {
    const panel = track.current.querySelectorAll('.ind-panel')[i];
    if (native) { panel.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); return; }
    const s = st.current; if (!s) return;
    const dist = track.current.scrollWidth - window.innerWidth;
    const target = panel.offsetLeft + panel.offsetWidth / 2 - window.innerWidth / 2;
    scrollToTarget(s.start + gsap.utils.clamp(0, 1, target / dist) * (s.end - s.start));
  };

  return (
    <div data-nav-theme="ink">
      <section ref={root} id="industries" className={`relative bg-ink text-bone ${native ? 'py-[12vh]' : 'h-screen overflow-hidden'}`} aria-label="Industries">
        <div className={`${native ? 'mb-8' : 'absolute left-0 right-0 top-[5.4rem] z-10'} flex items-center justify-between px-[var(--pad)] mono`}>
          <span>(04) Eight industries</span>
          <span className="tabular-nums">{String(idx + 1).padStart(2, '0')} / 08</span>
        </div>
        <div className={native ? 'ind-scroll' : 'h-full'}>
          <div ref={track} className="ind-track" style={native ? undefined : { paddingTop: '8rem', paddingBottom: '5.2rem' }}>
            <div className="flex w-[min(62vw,860px)] shrink-0 flex-col justify-between pr-[3vw]" style={native ? { width: '86vw', paddingBottom: '2rem', scrollSnapAlign: 'start' } : undefined}>
              <MaskLines as="h2" className="display text-[clamp(3.4rem,9vw,10rem)]" lines={['Eight', <>worlds<span className="serif text-vermilion">,</span></>, 'one way', <>of <span className="serif" style={{ fontSize: '1.05em' }}>working.</span></>]} />
              <p className="max-w-md text-lg leading-snug opacity-80" style={{ fontStretch: '90%' }}>Every industry has its own paperwork, its own rhythm and its own bottlenecks. Open any of them to see the systems we would build.<span className="mono mt-4 block text-vermilion">{native ? 'Swipe →' : 'Keep scrolling →'}</span></p>
            </div>
            {INDUSTRIES.map((x, i) => {
              const Poster = POSTERS[x.slug];
              return (
                <article key={x.slug} className="ind-panel group">
                  <div className="ind-poster"><div><Poster /></div>
                    <span className="ind-num display outline-text absolute -bottom-4 left-4 text-[clamp(7rem,15vw,15rem)] leading-none text-bone/90">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="flex flex-col justify-between p-[clamp(1.2rem,2.6vw,2.8rem)]">
                    <div className="flex items-start justify-between"><span className="mono">Industry {String(i + 1).padStart(2, '0')}</span><span className="ind-arrow display text-4xl text-vermilion" aria-hidden="true">↗</span></div>
                    <div>
                      <h3 className="display text-[clamp(2.2rem,4.6vw,5.2rem)]"><Scramble text={x.name} trigger="hover" /></h3>
                      <p className="serif mt-3 max-w-md text-[clamp(1.2rem,1.9vw,1.9rem)] leading-[1.1]">{x.short}</p>
                    </div>
                    <ul className="flex flex-wrap gap-2">{x.modules.slice(0, 4).map(([m]) => <li key={m} className="chip" style={{ fontSize: '0.64rem' }}>{m}</li>)}</ul>
                  </div>
                  <TLink to={`/industries/${x.slug}`} className="absolute inset-0 z-10" aria-label={`Explore ${x.name}`} data-cursor="Explore" />
                </article>
              );
            })}
            <div className="w-[8vw] shrink-0" aria-hidden="true" />
          </div>
        </div>
        <div className={`${native ? 'mt-8' : 'absolute inset-x-0 bottom-5 z-10'} px-[var(--pad)]`}>
          <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 mono">
            {INDUSTRIES.map((x, i) => <button key={x.slug} type="button" onClick={() => jump(i)} className={`transition-opacity ${idx === i ? 'text-vermilion' : 'opacity-60 hover:opacity-100'}`} aria-label={`Go to ${x.name}`}>{String(i + 1).padStart(2, '0')}</button>)}
          </div>
          <div className="ind-meter meter" style={{ background: 'rgba(232,225,207,.18)' }}><i /></div>
        </div>
      </section>
    </div>
  );
}
