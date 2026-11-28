'use client';
import { useEffect, useRef } from 'react';

/**
 * Light that follows the visitor, so the copper reads as metal rather than
 * as a flat colour (styles: "Copper as a material" in globals.css).
 *
 * - With a mouse or trackpad: a soft warm spotlight follows the pointer over
 *   the dark page, and the sheen on every `[data-metal]` element slides with
 *   the pointer's horizontal position.
 * - On a phone that reports its orientation without asking (Android): the
 *   same sheen follows the tilt of the device. iOS only reports it after a
 *   permission prompt, which a decoration has no business raising, so there
 *   the sheen stays where the stylesheet puts it.
 *
 * Nothing here is needed to read or use the page: it loads after hydration,
 * writes two custom properties per frame at most, and does nothing at all
 * for anyone who prefers reduced motion.
 */
const PointerLight = () => {
  const spotlight = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frame = 0;
    let next = null;
    // The metal elements on the page, looked up again every couple of
    // seconds: sections mount and unmount as the visitor moves around.
    let metals = [];
    let metalsAt = -Infinity;
    const paint = () => {
      frame = 0;
      if (!next) return;
      const now = performance.now();
      if (now - metalsAt > 2000) {
        metals = [...document.querySelectorAll('[data-metal]')];
        metalsAt = now;
      }
      const sheen = next.sheen.toFixed(3);
      for (const metal of metals) metal.style.setProperty('--sheen', sheen);
      const light = spotlight.current;
      if (light && next.x !== undefined) {
        light.style.setProperty('--px', `${next.x}px`);
        light.style.setProperty('--py', `${next.y}px`);
        light.dataset.on = '';
      }
    };
    const schedule = (value) => {
      next = value;
      frame ||= requestAnimationFrame(paint);
    };

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onPointer = (event) => {
      if (event.pointerType === 'touch') return;
      schedule({ x: event.clientX, y: event.clientY, sheen: event.clientX / window.innerWidth });
    };
    // gamma is the left-right tilt, -90..90; a relaxed hand moves about ±25.
    const onTilt = (event) => {
      if (event.gamma == null) return;
      schedule({ sheen: Math.min(1, Math.max(0, 0.5 + event.gamma / 50)) });
    };
    const tilts =
      !fine && typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission !== 'function';

    if (fine) window.addEventListener('pointermove', onPointer, { passive: true });
    if (tilts) window.addEventListener('deviceorientation', onTilt, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onTilt);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={spotlight} className="pointer-spotlight" aria-hidden="true" />;
};

export default PointerLight;
