'use client';
import { useEffect, useRef } from 'react';

/**
 * How far an element has left through the top of the viewport, as a custom
 * property, so its own stylesheet can tip it back, sink it or fade it while
 * it goes (the hero's work stage does all three).
 *
 * `useScrollLeave()` returns a ref. While the element is on screen, its
 * `--leave` property follows the scroll: 0 until its top edge passes `offset`
 * pixels from the top of the viewport (the height of the fixed header, more
 * or less), then up to 1 once `span` of its height has gone past that line.
 * Nothing else changes: no class, no re-render, native scroll only.
 *
 * Put the ref on an element that is NOT moved by the property (its box is
 * measured each frame), and read `--leave` on its children:
 *
 *   .thing { transform: rotateX(calc(var(--leave, 0) * 12deg)); }
 *
 * Like useTilt it is decoration: nothing is written under reduced motion,
 * the value rests at 0 before hydration, and the scroll listener (passive,
 * one measurement per frame) only runs while the element is in the viewport.
 *
 * Options:
 * - `offset` (px, default 96): where "leaving" starts, from the viewport top.
 * - `span` (0..1, default 0.85): the share of the element's height over
 *   which the value runs from 0 to 1.
 * - `property` (default '--leave'): the custom property to write.
 */
export const useScrollLeave = ({ offset = 96, span = 0.85, property = '--leave' } = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frame = 0;
    let last = 0;
    let listening = false;

    const measure = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      if (!box.height) return;
      const value = Math.max(0, Math.min(1, (offset - box.top) / (box.height * span)));
      if (Math.abs(value - last) < 0.002) return;
      last = value;
      element.style.setProperty(property, value.toFixed(3));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === listening) return;
      listening = entry.isIntersecting;
      if (listening) {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        onScroll();
      } else {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [offset, span, property]);

  return ref;
};
