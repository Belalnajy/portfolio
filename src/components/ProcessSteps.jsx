'use client';
import { useTranslation } from 'react-i18next';
import {
  FaComments,
  FaDraftingCompass,
  FaCode,
  FaVial,
  FaRocket,
  FaLifeRing,
} from 'react-icons/fa';
import Reveal from './Reveal';
import { revealDelay } from '../lib/motion';
import { GLYPHS, UNIT, MODULE, RADIUS, cellsOf } from '../lib/block-patterns';

const PROCESS_STEPS = [
  { key: 'discovery', icon: <FaComments /> },
  { key: 'blueprint', icon: <FaDraftingCompass /> },
  { key: 'build', icon: <FaCode /> },
  { key: 'review', icon: <FaVial /> },
  { key: 'launch', icon: <FaRocket /> },
  { key: 'support', icon: <FaLifeRing /> },
];

// A step's number in the block numerals, as one path: these numbers never
// change or assemble, so they do not need BlockNumber's thirteen movable
// modules per digit (some fifty elements a step), only their outline.
const GAP = 0.7; // columns between digits, as BlockNumber sets them
const moduleAt = (x, y) =>
  `M${x + RADIUS} ${y}h${MODULE - 2 * RADIUS}a${RADIUS} ${RADIUS} 0 0 1 ${RADIUS} ${RADIUS}v${MODULE - 2 * RADIUS}` +
  `a${RADIUS} ${RADIUS} 0 0 1 -${RADIUS} ${RADIUS}h-${MODULE - 2 * RADIUS}a${RADIUS} ${RADIUS} 0 0 1 -${RADIUS} -${RADIUS}` +
  `v-${MODULE - 2 * RADIUS}a${RADIUS} ${RADIUS} 0 0 1 ${RADIUS} -${RADIUS}z`;
const StepNumber = ({ value }) => {
  let column = 0;
  let d = '';
  for (const char of value) {
    for (const [r, c] of cellsOf(GLYPHS[char])) d += moduleAt((column + c) * UNIT, r * UNIT);
    column += GLYPHS[char][0].length + GAP;
  }
  const width = (column - GAP) * UNIT - (UNIT - MODULE);
  const height = 5 * UNIT - (UNIT - MODULE);
  return (
    <svg className="step-digits" viewBox={`0 0 ${width} ${height}`} width={(22 * width) / height} height={22} focusable="false">
      <path d={d} />
    </svg>
  );
};

/**
 * The delivery process as a grid of steps, each with its deliverable. One
 * implementation for /services (all six steps) and the home page's "how we
 * start" strip (the first few, `count`).
 *
 * Below md it is a timeline whatever `className` asks for: one column, the
 * icon tile on the inline-start rail with a line running from tile to tile,
 * and each step's text in an .m-card beside it.
 *
 * One copper thread runs through the steps as they are scrolled past
 * (`.process-step` in globals.css): down the rail on phones, along the top
 * edge of each plate in turn from md. As the thread reaches a step its plate
 * lifts and its number (in the block numerals) lights up. Scroll-driven CSS,
 * so it costs no JavaScript; where the browser has no scroll timelines the
 * plates simply rest lifted and lit.
 */
const ProcessSteps = ({ count = PROCESS_STEPS.length, className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4' }) => {
  const { t } = useTranslation();
  return (
    <ol className={`process-steps ${className} max-md:grid-cols-1! max-md:gap-3!`}>
      {PROCESS_STEPS.slice(0, count).map((step, index) => (
        <Reveal as="li" y={16} delay={revealDelay(index)}
          key={step.key}
          className="process-step relative text-start max-md:flex max-md:gap-3 max-md:after:absolute max-md:after:start-[1.375rem] max-md:after:top-8 max-md:after:-bottom-11 max-md:after:w-px max-md:after:bg-[rgb(var(--border-control))]/45 max-md:last:after:hidden">
          {/* Phones: the icon tile on the rail. From md it sits in the plate. */}
          <span aria-hidden="true" className="md:hidden shrink-0 inline-flex items-center justify-center w-11 h-11 mt-2.5 rounded-xl text-base bg-[rgb(var(--surface))] text-[rgb(var(--primary))] border border-[rgb(var(--primary))]/35 shadow-[var(--elev-1)] relative z-10">
            {step.icon}
          </span>
          <div className="step-plate min-w-0 max-md:flex-1 m-card">
            <div className="step-head">
              <span className="step-number" aria-hidden="true">
                <StepNumber value={String(index + 1).padStart(2, '0')} />
              </span>
              <span aria-hidden="true" className="step-icon">
                {step.icon}
              </span>
            </div>
            <h3 className="font-display font-bold text-lg text-[rgb(var(--foreground))] leading-snug mb-1.5 max-md:mb-2 max-md:leading-[1.3] rtl:max-md:leading-[1.6]">
              {t(`process.steps.${step.key}.title`)}
            </h3>
            <p className="text-sm text-[rgb(var(--muted-foreground))] leading-relaxed mb-3 type-small">
              {t(`process.steps.${step.key}.desc`)}
            </p>
            <span className="inline-block text-[11px] max-md:text-xs font-semibold px-2.5 py-0.5 max-md:py-1 rounded-full bg-[rgb(var(--primary))]/10 text-[rgb(var(--primary))]">
              {t(`process.steps.${step.key}.deliverable`)}
            </span>
          </div>
        </Reveal>
      ))}
    </ol>
  );
};

export default ProcessSteps;
