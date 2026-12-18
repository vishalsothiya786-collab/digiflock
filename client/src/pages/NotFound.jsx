import { useEffect } from 'react';
import { TLink } from '../lib/transition';

export default function NotFound() {
  useEffect(() => { document.title = 'Page not found — Digiflock Media'; }, []);
  return (
    <section data-nav-theme="ink" className="grid min-h-screen content-center gap-6 bg-ink px-[var(--pad)] py-32 text-bone">
      <p className="mono text-vermilion">Error 404</p>
      <h1 className="display text-[clamp(4rem,16vw,18rem)]">Lost <span className="serif text-vermilion">paper.</span></h1>
      <p className="serif max-w-md text-3xl">This page isn’t in the system.</p>
      <div><TLink to="/" className="btn">Back to the start →</TLink></div>
    </section>
  );
}
