/** Scroll to an element/selector/y. Uses Lenis when active, native otherwise. */
export function scrollToTarget(target, opts = {}) {
  const lenis = window.__lenis;
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (lenis) {
    lenis.scrollTo(el ?? target, { duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4), ...opts });
    return;
  }
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'auto' });
  else el?.scrollIntoView({ behavior: 'auto', block: 'start' });
}
