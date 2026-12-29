import { useEffect, type RefObject } from 'react';

export function usePointerMotion(ref: RefObject<HTMLDivElement>, enabled: boolean) {
  useEffect(() => {
    const field = ref.current;
    if (!field || !enabled) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const background = field.querySelector<HTMLElement>('.ambient-response');
    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let moved = true;
    let pointerInside = false;
    let hovered: HTMLElement | null = null;
    let previous: HTMLElement | null = null;

    const clearSpotlight = (element: HTMLElement | null) => {
      element?.style.removeProperty('--spot-x');
      element?.style.removeProperty('--spot-y');
      element?.style.removeProperty('--tilt-x');
      element?.style.removeProperty('--tilt-y');
      element?.removeAttribute('data-pointer-active');
    };
    const update = () => {
      frame = 0;
      // Read geometry first; all style writes share one frame, without React renders.
      const rect = hovered?.isConnected ? hovered.getBoundingClientRect() : null;
      if (moved) {
        moved = false;
        const pointerX = (x / window.innerWidth - 0.5) * 28;
        const pointerY = (y / window.innerHeight - 0.5) * 20;
        field.style.setProperty('--pointer-x', `${pointerX.toFixed(1)}px`);
        field.style.setProperty('--pointer-y', `${pointerY.toFixed(1)}px`);
      }
      if (background) background.style.translate = `0 ${(-Math.min(window.scrollY * 0.018, 110)).toFixed(1)}px`;
      if (previous !== hovered) clearSpotlight(previous);
      if (hovered && rect) {
        hovered.style.setProperty('--spot-x', `${(x - rect.left).toFixed(1)}px`);
        hovered.style.setProperty('--spot-y', `${(y - rect.top).toFixed(1)}px`);
        if (hovered.hasAttribute('data-tilt') && rect.width && rect.height) {
          hovered.style.setProperty('--tilt-x', `${(0.5 - (y - rect.top) / rect.height) * 8}deg`);
          hovered.style.setProperty('--tilt-y', `${((x - rect.left) / rect.width - 0.5) * 10}deg`);
        }
        if (previous !== hovered) hovered.dataset.pointerActive = 'true';
      }
      previous = hovered;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType === 'touch') return;
      x = event.clientX;
      y = event.clientY;
      moved = pointerInside = true;
      hovered = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-spotlight]') : null;
      schedule();
    };
    const onScroll = () => {
      // A different card can slide under a stationary mouse.
      if (pointerInside) hovered = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-spotlight]') ?? null;
      schedule();
    };
    const resetPointer = () => {
      moved = true;
      pointerInside = false;
      x = window.innerWidth / 2;
      y = window.innerHeight / 2;
      hovered = null;
      schedule();
    };

    const disconnect = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resetPointer);
      window.removeEventListener('blur', resetPointer);
      document.documentElement.removeEventListener('pointerleave', resetPointer);
      clearSpotlight(previous);
      previous = hovered = null;
      field.style.removeProperty('--pointer-x');
      field.style.removeProperty('--pointer-y');
      background?.style.removeProperty('translate');
    };
    const syncPointer = () => {
      if (!finePointer.matches) return disconnect();
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', resetPointer);
      window.addEventListener('blur', resetPointer);
      document.documentElement.addEventListener('pointerleave', resetPointer);
      resetPointer();
    };
    finePointer.addEventListener('change', syncPointer);
    syncPointer();

    return () => {
      finePointer.removeEventListener('change', syncPointer);
      disconnect();
    };
  }, [enabled, ref]);
}
