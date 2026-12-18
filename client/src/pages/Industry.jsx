import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { INDUSTRIES } from '../data/content';
import { POSTERS } from '../components/Posters';
import { MaskLines, Roll } from '../components/Text';
import { TLink } from '../lib/transition';
import Magnetic from '../components/Magnetic';
import NotFound from './NotFound';

export default function Industry() {
  const { slug } = useParams();
  const i = INDUSTRIES.findIndex((x) => x.slug === slug);
  const x = INDUSTRIES[i];
  useEffect(() => { if (x) document.title = `${x.name} software — Digiflock Media`; }, [x]);
  if (!x) return <NotFound />;
  const Poster = POSTERS[x.slug];
  const next = INDUSTRIES[(i + 1) % INDUSTRIES.length];
  const num = String(i + 1).padStart(2, '0');

  return (
    <article key={x.slug}>
      <header data-nav-theme="ink" className="relative grid min-h-[100svh] items-end overflow-hidden bg-ink px-[var(--pad)] pb-[8vh] pt-32 text-bone lg:grid-cols-[1.3fr_0.8fr] lg:gap-10">
        <div className="relative z-10">
          <TLink to="/#industries" className="mono mb-8 inline-block text-vermilion hover:underline">← All eight industries</TLink>
          <p className="mono mb-4">Industry {num} / 08</p>
          <MaskLines as="h1" on="intro" delay={0.2} className="display text-[clamp(3.2rem,9.4vw,11rem)]" lines={x.name.split(' & ').length > 1 ? [x.name.split(' & ')[0] + ' &', x.name.split(' & ').slice(1).join(' & ')] : [x.name]} />
          <p className="serif mt-6 max-w-xl text-[clamp(1.5rem,2.6vw,2.6rem)] leading-[1.05]">{x.short}</p>
        </div>
        <div className="relative mt-10 aspect-[4/5] max-h-[70vh] overflow-hidden bg-ink shadow-[0_0_0_1.5px_#E8E1CF] lg:mt-0" aria-hidden="true">
          <Poster />
          <span className="display outline-text absolute -bottom-4 left-3 text-[clamp(7rem,14vw,14rem)] leading-none text-bone">{num}</span>
        </div>
      </header>

      <section data-nav-theme="bone" className="bg-bone px-[var(--pad)] py-[14vh] text-ink">
        <p className="mono mb-8">The reality today</p>
        <ol>
          {x.pains.map((p, k) => (
            <li key={p} className="grid gap-4 border-t-[1.5px] border-ink py-8 md:grid-cols-[6rem_1fr]">
              <span className="display outline-text text-5xl">{String(k + 1).padStart(2, '0')}</span>
              <p className="max-w-4xl text-[clamp(1.6rem,3.4vw,3.6rem)] font-semibold leading-[1.05] tracking-tight">{p}</p>
            </li>
          ))}
        </ol>
      </section>

      <section data-nav-theme="vermilion" className="bg-vermilion px-[var(--pad)] py-[14vh] text-ink">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <MaskLines as="h2" className="display text-[clamp(2.8rem,7.6vw,8.5rem)]" lines={['Systems we', <>would <span className="serif" style={{ fontSize: '1.06em' }}>build.</span></>]} />
          <p className="mono max-w-xs">Descriptions of the kinds of modules this industry typically needs — a starting point, not a fixed package.</p>
        </div>
        <ul>
          {x.modules.map(([name, desc], k) => (
            <li key={name} className="group grid gap-2 border-t-[1.5px] border-ink py-6 transition-[padding] duration-500 hover:pl-4 md:grid-cols-[4rem_1.1fr_1fr] md:items-baseline">
              <span className="mono">{String(k + 1).padStart(2, '0')}</span>
              <h3 className="display text-[clamp(1.8rem,3.6vw,4rem)]">{name}</h3>
              <p className="text-lg leading-snug" style={{ fontStretch: '92%', fontWeight: 500 }}>{desc}</p>
            </li>
          ))}
          <li className="border-t-[1.5px] border-ink" />
        </ul>
      </section>

      <section data-nav-theme="ink" className="bg-ink px-[var(--pad)] py-[14vh] text-bone">
        <p className="mono mb-10">A typical flow, end to end</p>
        <ol className="grid gap-0 md:grid-cols-4">
          {x.flow.map((s, k) => (
            <li key={s} className="relative border-t-[1.5px] border-bone pb-10 pr-6 pt-6">
              <span className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-vermilion" aria-hidden="true" />
              <span className="mono text-vermilion">Step {k + 1}</span>
              <p className="display mt-3 text-[clamp(2rem,4vw,4.4rem)]">{s}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-wrap items-center gap-6">
          <Magnetic><TLink to={`/?industry=${x.slug}#contact`} className="btn" data-cursor="Talk"><Roll>Plan this for your business</Roll><span aria-hidden="true">→</span></TLink></Magnetic>
          <TLink to={`/industries/${next.slug}`} className="mono underline decoration-vermilion decoration-2 underline-offset-8" data-cursor="Next">Next: {next.name} →</TLink>
        </div>
      </section>
    </article>
  );
}
