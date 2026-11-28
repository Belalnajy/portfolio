'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import BlockNumber from './BlockNumber';

/**
 * A section's place in the page ("01", "02" …), for the heading inside it.
 * The home page wraps each section in <Numbered>; SectionHeading reads it and
 * draws the number in blocks before its eyebrow. Elsewhere there is no
 * provider, so headings are unchanged.
 */
const SectionNumberContext = createContext(null);
export const useSectionNumber = () => useContext(SectionNumberContext);
export const Numbered = ({ n, children }) => (
  <SectionNumberContext.Provider value={n}>{children}</SectionNumberContext.Provider>
);

const pad = (n) => String(n).padStart(2, '0');

/**
 * The page's position, kept in the margin: one number in blocks that
 * rearranges itself into the next as each section takes the middle of the
 * screen, the way the brand mark's B becomes an N. From lg there is also a
 * rail of modules, one per section, with the current one in copper.
 *
 * `ids` are the section ids in page order. Purely a visual echo of the
 * headings (which carry the same numbers), so it is hidden from assistive
 * technology and takes no pointer events. Before the first section and after
 * the last it fades out.
 *
 * Rendered into <body> after hydration, not inside <main>: the children of
 * <main> are sections whose rendering the page defers and measures (see
 * RootDocument), and this is not one of them.
 */
const SectionMarker = ({ ids }) => {
  // 0 = above the first numbered section (the hero): nothing to show yet.
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const inBand = new Set();
    // A thin band across the middle of the viewport: the section crossing it
    // is the one being read.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target);
          else inBand.delete(entry.target);
        }
        const active = sections.findLast((section) => inBand.has(section));
        setCurrent(active ? ids.indexOf(active.id) + 1 : 0);
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  if (!mounted) return null;
  return createPortal(
    <div className="section-marker" data-on={current ? '' : undefined} aria-hidden="true">
      {/* Holds the last number while fading out, so it does not flip to 00. */}
      <BlockNumber value={pad(current || 1)} height={22} className="section-marker-number" />
      <span className="section-marker-rail">
        {ids.map((id, index) => (
          <span key={id} data-current={index + 1 === current ? '' : undefined} />
        ))}
      </span>
    </div>,
    document.body,
  );
};

export default SectionMarker;
