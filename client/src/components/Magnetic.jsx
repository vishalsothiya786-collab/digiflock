import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { isFine, isReduced } from '../lib/hooks';

/** Wraps a child so it is gently pulled toward the pointer. No-op on touch / reduced motion. */
export default function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!isFine() || isReduced()) return undefined;
    const el = ref.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); gsap.set(el, { clearProps: 'transform' }); };
  }, [strength]);
  return <span ref={ref} className={`inline-block ${className}`}>{children}</span>;
}
