import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function useLaptopScene(mode: 'opening' | 'devices' = 'opening') {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;
    const track = mode === 'opening' ? stage.querySelector<HTMLElement>('.scene-track') : stage;
    if (!track) return;
    const pin = track.querySelector<HTMLElement>('.scene-pin');
    const copy = stage.querySelector<HTMLElement>('.hero-copy');

    let frame = 0;
    let visible = true;
    let start = 0;
    let distance = 0;
    const update = () => {
      frame = 0;
      if (!distance) {
        const top = track.getBoundingClientRect().top + window.scrollY;
        if (pin && copy) {
          // Let the intro clear short screens before the camera starts moving.
          track.style.setProperty('--intro', copy.offsetHeight + 'px');
          start = Math.max(0, top - (parseFloat(getComputedStyle(pin).top) || 0));
          distance = Math.max(1, track.offsetHeight - pin.offsetHeight);
        } else {
          start = top - window.innerHeight;
          distance = Math.max(1, Math.min(window.innerHeight * .72, track.offsetHeight + window.innerHeight * .16));
        }
      }
      const progress = clamp((window.scrollY - start) / distance);
      track.style.setProperty('--scene', progress.toFixed(4));
      if (pin) track.toggleAttribute('data-closed', progress < .27);
    };
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const resize = () => {
      distance = 0;
      schedule();
    };
    const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) resize();
    }, { rootMargin: '150px' }) : null;
    observer?.observe(stage);
    const sizes = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    sizes?.observe(stage);
    if (pin) sizes?.observe(pin);
    if (copy) sizes?.observe(copy);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      sizes?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      track.style.removeProperty('--scene');
      track.style.removeProperty('--intro');
      track.removeAttribute('data-closed');
    };
  }, [mode, reducedMotion]);

  return stageRef;
}
