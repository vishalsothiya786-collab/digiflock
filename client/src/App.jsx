import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { IntroContext, isReduced } from './lib/hooks';
import { TransitionProvider } from './lib/transition';
import { ScrollTrigger } from './lib/gsap';
import { warmUp } from './lib/api';
import SmoothScroll from './components/SmoothScroll';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';

const Industry = lazy(() => import('./pages/Industry'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollReset() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true }); else window.scrollTo(0, 0);
    const t = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => clearTimeout(t);
  }, [pathname]);
  return null;
}

function Shell() {
  return (
    <>
      <ScrollReset />
      <main id="main">
        <Suspense fallback={<div className="min-h-screen bg-ink" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/industries/:slug" element={<Industry />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const skip = isReduced() || (typeof window !== 'undefined' && (sessionStorage.getItem('dg-loaded') === '1' || window.location.pathname !== '/'));
  const [loading, setLoading] = useState(!skip);
  const done = useCallback(() => { sessionStorage.setItem('dg-loaded', '1'); setLoading(false); }, []);

  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : '';
    window.__lenis?.[loading ? 'stop' : 'start']?.();
    if (!loading) setTimeout(() => ScrollTrigger.refresh(), 300);
  }, [loading]);

  useEffect(() => { warmUp(); }, []);

  // Fonts change text metrics — pinned sections must re-measure once they settle.
  useEffect(() => { document.fonts?.ready.then(() => ScrollTrigger.refresh()); }, []);

  return (
    <BrowserRouter>
      <IntroContext.Provider value={{ ready: !loading }}>
        <TransitionProvider>
          <SmoothScroll />
          <Cursor />
          <Nav />
          <AnimatePresence>{loading && <Loader key="loader" onDone={done} />}</AnimatePresence>
          <Shell />
        </TransitionProvider>
      </IntroContext.Provider>
    </BrowserRouter>
  );
}