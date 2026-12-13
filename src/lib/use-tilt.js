'use client';
import { useEffect, useRef } from 'react';

/**
 * Depth that answers the visitor (styles: "Depth" in globals.css).
 *
 * `useTilt()` returns a ref for a `.stage-3d` element. While a mouse or
 * trackpad pointer is over it, the element's `--tilt-x` and `--tilt-y` custom
 * properties follow the pointer, each from -1 to 1 with 0 at the centre, eased
 * so the surface glides rather than snaps. On a phone that reports its
 * orientation without a permission prompt (Android), the same two values
 * follow the tilt of the device while the element is on screen. Everything
 * inside reads the two values in CSS (`.tilt-surface`, `.depth-*`, or its own
 * transform), so React never re-renders for a pointer move.
 *
 * It is decoration: nothing is written for visitors who prefer reduced
 * motion, the values rest at 0 before hydration and when the pointer leaves,
 * and the listeners only run while the element is in the viewport.
 *
 * Options:
 * - `ease` (0..1, default 0.12): how much of the remaining distance is covered
 *   each frame. Lower is heavier.
 * - `gyro` (default true): follow the device's tilt on touch screens.
 * - `scope` ('self' | 'window', default 'self'): 'window' follows the pointer
 *   anywhere on the page, measured against the viewport, for a stage that
 *   should feel alive even when the pointer is over the text beside it.
 */
export const useTilt = ({ ease = 0.12, gyro = true, scope = 'self' } = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let visible = false;

    const paint = () => {
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      const settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
      if (settled) {
        current.x = target.x;
        current.y = target.y;
      }
      element.style.setProperty('--tilt-x', current.x.toFixed(3));
      element.style.setProperty('--tilt-y', current.y.toFixed(3));
      frame = settled ? 0 : requestAnimationFrame(paint);
    };
    const aim = (x, y) => {
      target.x = Math.max(-1, Math.min(1, x));
      target.y = Math.max(-1, Math.min(1, y));
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onPointer = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      if (scope === 'window') {
        aim((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
        return;
      }
      const box = element.getBoundingClientRect();
      aim(((event.clientX - box.left) / box.width) * 2 - 1, ((event.clientY - box.top) / box.height) * 2 - 1);
    };
    const onLeave = () => aim(0, 0);
    // gamma: left/right, -90..90. beta: front/back, with ~45° as the angle a
    // phone is usually held at. A third of the range is a full tilt.
    // Sensor noise below a fortieth of the range is ignored, so a phone lying
    // still does not keep a frame loop alive.
    const onOrientation = (event) => {
      if (event.gamma === null || event.beta === null) return;
      const x = Math.max(-1, Math.min(1, event.gamma / 30));
      const y = Math.max(-1, Math.min(1, (event.beta - 45) / 30));
      if (Math.abs(x - target.x) < 0.025 && Math.abs(y - target.y) < 0.025) return;
      aim(x, y);
    };

    const pointerTarget = scope === 'window' ? window : element;
    const listen = () => {
      if (fine) {
        pointerTarget.addEventListener('pointermove', onPointer, { passive: true });
        if (scope !== 'window') element.addEventListener('pointerleave', onLeave, { passive: true });
      } else if (gyro && 'DeviceOrientationEvent' in window) {
        // Never asks for permission: where the browser wants a prompt first
        // (iOS), no events arrive and the stage simply rests.
        window.addEventListener('deviceorientation', onOrientation, { passive: true });
      }
    };
    const unlisten = () => {
      pointerTarget.removeEventListener('pointermove', onPointer);
      element.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('deviceorientation', onOrientation);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      if (visible) listen();
      else {
        unlisten();
        aim(0, 0);
      }
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      unlisten();
      cancelAnimationFrame(frame);
    };
  }, [ease, gyro, scope]);

  return ref;
};
