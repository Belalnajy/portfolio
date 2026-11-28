'use client';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaTimes } from 'react-icons/fa';
import { BLUEPRINT_KEY, setBlueprint, useBlueprint } from '../lib/useBlueprint';

// Tailwind's breakpoints, largest first: the name the layout is on right now.
const BREAKPOINTS = [
  ['2xl', 1536],
  ['xl', 1280],
  ['lg', 1024],
  ['md', 768],
  ['sm', 640],
];
const breakpointOf = (width) => BREAKPOINTS.find(([, min]) => width >= min)?.[0] ?? 'base';

// What to call an element in the readout: its section id, else its tag.
const nameOf = (element) => {
  const tag = element.tagName.toLowerCase();
  return element.id ? `${tag} · ${element.id}` : tag;
};

/**
 * Blueprint mode's own chrome: the column guides laid over the page and a
 * readout of the viewport, the breakpoint in force and the size of whatever
 * the pointer (or the last tap) is on. The outlines and section labels are
 * pure CSS, switched by <html data-blueprint> (globals.css).
 *
 * Loaded after hydration. Renders nothing until the mode is on, apart from
 * restoring a remembered choice once.
 */
const Blueprint = () => {
  const { t } = useTranslation();
  const { on } = useBlueprint();
  const [viewport, setViewport] = useState(null);
  const [target, setTarget] = useState(null);

  // A visitor who left it on finds it on.
  useEffect(() => {
    try {
      if (localStorage.getItem(BLUEPRINT_KEY)) setBlueprint(true);
    } catch {
      // Storage blocked: nothing was remembered.
    }
  }, []);

  useEffect(() => {
    if (!on) return undefined;
    const measure = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    measure();
    let frame = 0;
    const inspect = (event) => {
      const element = event.target;
      if (!(element instanceof Element) || element.closest('.bp-readout')) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = element.getBoundingClientRect();
        setTarget({ name: nameOf(element), w: Math.round(box.width), h: Math.round(box.height) });
      });
    };
    window.addEventListener('resize', measure);
    document.addEventListener('pointerover', inspect, { passive: true });
    document.addEventListener('pointerdown', inspect, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
      document.removeEventListener('pointerover', inspect);
      document.removeEventListener('pointerdown', inspect);
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <div className="bp-columns" aria-hidden="true">
        <div className="shell">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
      <div className="bp-readout" role="status" dir="ltr">
        <span className="bp-readout-title">{t('blueprint.title')}</span>
        {viewport && (
          <span>
            {viewport.w} × {viewport.h} · {breakpointOf(viewport.w)}
          </span>
        )}
        {target && (
          <span className="bp-readout-target">
            {target.name} · {target.w} × {target.h}
          </span>
        )}
        <button type="button" onClick={() => setBlueprint(false)} aria-label={t('blueprint.exit')} className="bp-readout-exit">
          <FaTimes aria-hidden="true" />
        </button>
      </div>
    </>
  );
};

export default Blueprint;
