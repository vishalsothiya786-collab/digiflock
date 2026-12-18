import { Suspense, lazy, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import Statement from '../sections/Statement';
import Services from '../sections/Services';
import Industries from '../sections/Industries';
import Process from '../sections/Process';
import Contact from '../sections/Contact';
import { ScrollTrigger } from '../lib/gsap';
import { scrollToTarget } from '../lib/scroll';
import { useIntro } from '../lib/hooks';

// Heavier, self-contained sections load on demand.
const Anatomy = lazy(() => import('../sections/Anatomy'));
const Lab = lazy(() => import('../sections/Lab'));
const Hold = () => <div className="min-h-screen bg-bone" aria-hidden="true" />;

export default function Home() {
  const { hash } = useLocation();
  const { ready } = useIntro();
  useEffect(() => { document.title = 'Digiflock Media — Custom software that automates your business operations'; }, []);
  useEffect(() => {
    if (!hash || !ready) return undefined;
    const t = setTimeout(() => { ScrollTrigger.refresh(); scrollToTarget(hash); }, 600);
    return () => clearTimeout(t);
  }, [hash, ready]);
  return (
    <>
      <Hero />
      <Statement />
      <Services />
      <Industries />
      <Suspense fallback={<Hold />}><Anatomy /></Suspense>
      <Process />
      <Suspense fallback={<Hold />}><Lab /></Suspense>
      <Contact />
    </>
  );
}
