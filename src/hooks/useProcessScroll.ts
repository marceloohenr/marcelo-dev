import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

// Derive both the controls and the animation from the same two sticky boundaries.
function measure(track: HTMLElement, pin: HTMLElement) {
  const inset = parseFloat(getComputedStyle(pin).top) || 0;
  return {
    start: window.scrollY + track.getBoundingClientRect().top - inset,
    travel: track.offsetHeight - pin.offsetHeight,
  };
}

export function useProcessScroll(count: number) {
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = track.current;
    const scene = pin.current;
    if (!section || !scene || reducedMotion) return;

    let frame = 0;
    let visible = true;
    let current = -1;
    const update = () => {
      frame = 0;
      const { start, travel } = measure(section, scene);
      if (travel <= 0) return;
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / travel));
      const next = Math.round(progress * (count - 1));
      if (current !== next) {
        current = next;
        setActive(next);
      }
      scene.style.setProperty('--journey', String(progress));
    };
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const resize = () => {
      scene.style.setProperty('--pin-height', scene.offsetHeight + 'px');
      schedule();
    };
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      scene.toggleAttribute('data-visible', visible);
      if (visible) schedule();
    }, { rootMargin: '160px' });
    observer?.observe(section);
    const sizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    sizes?.observe(section);
    sizes?.observe(scene);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize);
    resize();
    return () => {
      observer?.disconnect();
      sizes?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
      scene.removeAttribute('data-visible');
      scene.style.removeProperty('--pin-height');
      scene.style.removeProperty('--journey');
    };
  }, [count, reducedMotion]);

  const goTo = (index: number) => {
    if (!track.current || !pin.current || index < 0 || index >= count) return;
    const { start, travel } = measure(track.current, pin.current);
    // The scene performs the transition, even for a direct jump across several steps.
    window.scrollTo({ top: start + travel * index / (count - 1), behavior: 'instant' });
  };

  return { track, pin, active, goTo };
}
