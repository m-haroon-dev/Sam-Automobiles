// Gentle autoplay for the home car carousel. Works with both the desktop (GSAP) and touch (native scroll)
// controllers, which share select() and activeIndex and wrap from the last car back to the first.
// It pauses while the visitor is on the cards, resumes a little after they leave or swipe, stops while the
// carousel is off screen or the tab is hidden, and never runs for visitors who prefer reduced motion.
export const AUTOPLAY_INTERVAL = 3200;
export const AUTOPLAY_GLIDE = 1.2; // seconds per move: slow and smooth
export const AUTOPLAY_RESUME = 5000;

export function initCatalogueAutoplay(root, controller, {win = window, interval = AUTOPLAY_INTERVAL, resumeAfter = AUTOPLAY_RESUME, glide = AUTOPLAY_GLIDE} = {}) {
  const reduced = win.matchMedia?.('(prefers-reduced-motion: reduce)');
  if (!controller || reduced?.matches) return () => {};
  const doc = root.ownerDocument;
  let timer = 0, resumeTimer = 0, hovering = false, focused = false, visible = true, held = false, destroyed = false;
  const cleanup = [];
  const listen = (target, type, fn, options) => { if (!target) return; target.addEventListener(type, fn, options); cleanup.push(() => target.removeEventListener(type, fn, options)); };
  const canRun = () => !destroyed && !held && !hovering && !focused && visible && doc.visibilityState !== 'hidden';
  const clear = () => { win.clearTimeout(timer); timer = 0; };
  function schedule(delay = interval) { clear(); if (canRun()) timer = win.setTimeout(tick, delay); }
  function tick() { timer = 0; if (!canRun()) return; controller.select(controller.activeIndex + 1, {duration: glide, ease: 'power2.inOut'}); schedule(); }
  // After a swipe, drag, wheel or arrow press, wait before moving on so the visitor keeps control.
  function hold() { clear(); held = true; win.clearTimeout(resumeTimer); resumeTimer = win.setTimeout(() => { held = false; schedule(); }, resumeAfter); }

  listen(root, 'pointerenter', e => { if (e.pointerType === 'mouse') { hovering = true; clear(); } });
  listen(root, 'pointerleave', e => { if (e.pointerType === 'mouse') { hovering = false; schedule(); } });
  listen(root, 'pointerdown', e => { if (e.pointerType !== 'mouse') hold(); });
  listen(root, 'wheel', hold, {passive: true});
  listen(root, 'keydown', e => { if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) hold(); });
  listen(root, 'click', e => { if (e.target.closest?.('[data-stage-prev],[data-stage-next],[data-stage-select]')) hold(); });
  // Keyboard focus pauses; a mouse click that leaves focus on an arrow does not keep it paused.
  listen(root, 'focusin', e => { focused = Boolean(e.target.matches?.(':focus-visible')); if (focused) clear(); });
  listen(root, 'focusout', e => { if (!root.contains(e.relatedTarget)) { focused = false; schedule(); } });
  listen(doc, 'visibilitychange', () => schedule());

  const observer = win.IntersectionObserver ? new win.IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }, {threshold: .35}) : null;
  observer?.observe(root);

  root.dataset.autoplay = 'on'; schedule();
  return () => {
    destroyed = true; clear(); win.clearTimeout(resumeTimer); observer?.disconnect();
    cleanup.forEach(fn => fn()); root.dataset.autoplay = 'off';
  };
}
