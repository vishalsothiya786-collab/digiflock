import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { isFine } from '../lib/hooks';

/**
 * Context-aware cursor. Elements opt in with data-cursor="Label" (big labelled disc);
 * links/buttons get a soft expanded ring; text fields get a caret bar.
 */
export default function Cursor() {
  const root = useRef(null);
  const label = useRef(null);
  useEffect(() => {
    if (!isFine()) return undefined;
    document.body.classList.add('has-cursor');
    const el = root.current;
    const x = gsap.quickTo(el, 'x', { duration: 0.28, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.28, ease: 'power3' });
    const move = (e) => { x(e.clientX); y(e.clientY); if (el.style.opacity !== '1') el.style.opacity = '1'; };
    const over = (e) => {
      const t = e.target;
      const tag = t.closest?.('[data-cursor]');
      if (tag) { label.current.textContent = tag.dataset.cursor; el.dataset.state = 'label'; return; }
      if (t.closest?.('input,textarea')) { el.dataset.state = 'text'; return; }
      el.dataset.state = t.closest?.('a,button,[role="button"],select,summary') ? 'link' : '';
    };
    const leave = () => { el.style.opacity = '0'; };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      document.body.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);
  return (
    <div ref={root} className="cursor" style={{ opacity: 0 }} data-state="" aria-hidden="true">
      <div className="cursor__ring"><span ref={label} className="cursor__label" /></div>
      <div className="cursor__dot" />
    </div>
  );
}
