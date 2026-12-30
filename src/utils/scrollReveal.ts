import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Registers subtle, once-only scroll-triggered reveal animations on elements
 * marked with `[data-reveal]` inside a container. Automatically disabled
 * when prefers-reduced-motion is enabled.
 */
export function initScrollReveals(container: HTMLElement): () => void {
  if (prefersReducedMotion()) {
    return () => undefined;
  }

  const ctx = gsap.context(() => {
    const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
    items.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });
  }, container);

  return () => ctx.revert();
}
