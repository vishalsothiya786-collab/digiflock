import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { scrollToTarget } from './scroll';
import { isReduced } from './hooks';

const Ctx = createContext({ go: () => {} });
export const useGo = () => useContext(Ctx).go;

/** Vermilion wipe between routes. Same-page hash links just scroll. */
export function TransitionProvider({ children }) {
  const navigate = useNavigate();
  const loc = useLocation();
  const [phase, setPhase] = useState('idle');
  const busy = useRef(false);

  const go = useCallback((to) => {
    const [path, hash] = to.split('#');
    const samePage = (path === '' || path === loc.pathname) && hash;
    if (samePage) { scrollToTarget(`#${hash}`); return; }
    if (to === loc.pathname + loc.hash || busy.current) return;
    if (isReduced()) { navigate(to); return; }
    busy.current = true;
    setPhase('cover');
    setTimeout(() => { navigate(to); setPhase('reveal'); }, 650);
    setTimeout(() => { setPhase('idle'); busy.current = false; }, 1600);
  }, [loc.pathname, loc.hash, navigate]);

  const y = phase === 'cover' ? '0%' : phase === 'reveal' ? '-100%' : '100%';
  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <motion.div className="pt" aria-hidden="true" initial={false} animate={{ y }}
        transition={phase === 'idle' ? { duration: 0 } : { duration: phase === 'cover' ? 0.65 : 0.85, ease: [0.76, 0, 0.24, 1] }}>
        <div className="grid h-full place-items-center"><span className="display text-ink" style={{ fontSize: 'clamp(3rem,12vw,10rem)' }}>digiflock<span className="serif text-bone">.</span></span></div>
      </motion.div>
    </Ctx.Provider>
  );
}

export function TLink({ to, children, className = '', onClick, ...rest }) {
  const go = useGo();
  return (
    <a href={to} className={className} {...rest}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault(); onClick?.(e); go(to);
      }}>{children}</a>
  );
}
