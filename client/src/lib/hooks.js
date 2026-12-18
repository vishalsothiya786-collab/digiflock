import { useEffect, useState, createContext, useContext } from 'react';

const get = (q) => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(q).matches : false);

export function useMedia(query) {
  const [m, setM] = useState(() => get(query));
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return m;
}
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');
export const isReduced = () => get('(prefers-reduced-motion: reduce)');
export const isFine = () => get('(hover: hover) and (pointer: fine)');

/** `ready` flips true once the loader has finished (or was skipped) so intro animations can start. */
export const IntroContext = createContext({ ready: true });
export const useIntro = () => useContext(IntroContext);
