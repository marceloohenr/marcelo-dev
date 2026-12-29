export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') {
    return true;
  }

  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Smooth small gaps between touch events, but never trail a jump to another section.
export function followScroll(current: number, target: number, elapsedMs: number) {
  const delta = target - current;
  if (Math.abs(delta) <= 0.0005 || Math.abs(delta) >= 0.5) return target;
  return current + delta * (1 - Math.exp(-Math.min(elapsedMs, 32) / 48));
}

export const getScrollBehavior = (): ScrollBehavior => {
  if (typeof window === 'undefined') {
    return 'auto';
  }

  return prefersReducedMotion() ? 'auto' : 'smooth';
};

export const scrollToSection = (id: string) => {
  if (typeof document === 'undefined') {
    return;
  }

  const element = document.getElementById(id);
  if (!element) {
    return;
  }

  element.scrollIntoView({
    behavior: getScrollBehavior(),
    block: 'start',
  });
};
