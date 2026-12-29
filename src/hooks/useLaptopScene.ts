import { useEffect, useRef } from 'react';
import { followScroll } from '../utils/motion';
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
    const camera = pin?.querySelector<HTMLElement>('.scene-camera');
    const copy = stage.querySelector<HTMLElement>('.hero-copy');
    const touch = window.matchMedia('(pointer: coarse)');

    let frame = 0;
    let visible = true;
    let start = 0;
    let distance = 0;
    let progress = 0;
    let lastTime = 0;
    const update = (time: number) => {
      frame = 0;
      if (!visible) return;
      const measuring = !distance;
      if (measuring) {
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
      const target = clamp((window.scrollY - start) / distance);
      if (!measuring && target === progress) {
        lastTime = 0;
        return;
      }
      const elapsed = lastTime ? time - lastTime : 1000 / 60;
      progress = touch.matches && !measuring ? followScroll(progress, target, elapsed) : target;
      lastTime = progress !== target ? time : 0;
      if (progress !== target) frame = requestAnimationFrame(update);
      if (camera) {
        // Once the lid is open, only the camera and storefront need to move.
        track.style.setProperty('--scene', Math.min(.5, progress).toFixed(4));
        track.toggleAttribute('data-closed', progress < .27);
        camera.style.setProperty('--browse', clamp((progress - .57) / .41).toFixed(4));
      } else {
        track.style.setProperty('--scene', progress.toFixed(4));
      }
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
    // On phones the browser bars resize the viewport even when neither scene moved.
    if (!sizes || (!pin && !touch.matches)) window.addEventListener('resize', resize);
    update(0);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      sizes?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      track.style.removeProperty('--scene');
      track.style.removeProperty('--intro');
      track.removeAttribute('data-closed');
      camera?.style.removeProperty('--browse');
    };
  }, [mode, reducedMotion]);

  return stageRef;
}
