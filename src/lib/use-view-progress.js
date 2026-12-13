'use client';
import { useEffect, useRef } from 'react';

/**
 * Scroll-linked motion where the browser has no view timelines.
 *
 * The showcase's scroll motion (a scene settling as it arrives, its numeral
 * and copy drifting at their own rate) is written once, as CSS keyframes
 * bound to a view timeline (`animation-timeline`), so the browser runs it off
 * the main thread and it works before any script. Browsers without view
 * timelines (Firefox, Safari before 26) would show the scenes at rest. For
 * them this hook marks the element `data-scrub="js"` and writes two custom
 * properties while it is on screen:
 *
 * - `--view-p`: 0 when the element's top reaches the bottom of the viewport,
 *   1 when its bottom leaves the top (the timeline's whole `cover` range);
 * - `--settle-p`: 0 to 1 over the first `settleEnd` of that range.
 *
 * The same keyframes then run paused, with a negative delay taken from those
 * values (see "v3:projects" in globals.css), so both paths share one
 * definition of the motion. Nothing is written for reduced motion, and where
 * view timelines exist the hook does nothing at all.
 *
 * One passive scroll listener serves every element; each is only measured
 * while an IntersectionObserver says it is on screen.
 */

const live = new Map();
let frame = 0;

const measure = () => {
  frame = 0;
  const height = window.innerHeight;
  for (const [element, settleEnd] of live) {
    const box = element.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (height - box.top) / (height + box.height)));
    element.style.setProperty('--view-p', p.toFixed(4));
    element.style.setProperty('--settle-p', Math.min(1, p / settleEnd).toFixed(4));
  }
};
const schedule = () => {
  if (!frame) frame = requestAnimationFrame(measure);
};

const supportsViewTimeline = () =>
  typeof CSS !== 'undefined' && CSS.supports('animation-timeline: view()');

export const useViewProgress = ({ enabled = true, settleEnd = 0.42 } = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element || supportsViewTimeline()) return undefined;
    if (typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    element.setAttribute('data-scrub', 'js');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (live.size === 0) {
          window.addEventListener('scroll', schedule, { passive: true });
          window.addEventListener('resize', schedule, { passive: true });
        }
        live.set(element, settleEnd);
        schedule();
      } else {
        release();
      }
    });
    const release = () => {
      if (!live.delete(element) || live.size > 0) return;
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
    observer.observe(element);

    return () => {
      observer.disconnect();
      release();
      element.removeAttribute('data-scrub');
      element.style.removeProperty('--view-p');
      element.style.removeProperty('--settle-p');
    };
  }, [enabled, settleEnd]);

  return ref;
};
